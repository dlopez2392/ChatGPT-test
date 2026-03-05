const ALLOWED = ['medlineplus.gov', 'nih.gov', 'cdc.gov'];

export const isAllowedSource = (url: string) => ALLOWED.some((d) => url.includes(d));

export const fetchHelp = async (query: string) => {
  const res = await fetch(`https://wsearch.nlm.nih.gov/ws/query?db=healthTopics&term=${encodeURIComponent(query)}`);
  const text = await res.text();
  const items = text.match(/<url>(.*?)<\/url>/g)?.slice(0, 5).map((u) => u.replace(/<\/?url>/g, '')) ?? [];
  return items.filter(isAllowedSource).map((url) => ({
    title: new URL(url).hostname,
    summary: 'Trusted health information. Talk to your provider for medical advice.',
    url
  }));
};
