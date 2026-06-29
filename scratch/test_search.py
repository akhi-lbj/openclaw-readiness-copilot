import httpx
import re

def web_search(query: str) -> str:
    """Search the web for information about a topic like 'openclaw'."""
    url = "https://html.duckduckgo.com/html/"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }
    params = {"q": query}
    try:
        response = httpx.post(url, headers=headers, data=params, timeout=10.0)
        if response.status_code != 200:
            return f"Search failed with status code {response.status_code}."
        
        html = response.text
        # Find results
        results = []
        # Match class="result__snippet" tags
        snippets = re.findall(r'<a class="result__snippet"[^>]*>(.*?)</a>', html, re.DOTALL)
        # Match class="result__a" tags or result-title
        titles = re.findall(r'<a class="result__a"[^>]*>(.*?)</a>', html, re.DOTALL)
        
        # Clean HTML tags from results
        def clean_html(raw_html):
            cleanr = re.compile('<.*?>')
            cleantext = re.sub(cleanr, '', raw_html)
            # Clean entities
            cleantext = cleantext.replace("&amp;", "&").replace("&quot;", '"').replace("&apos;", "'").replace("&lt;", "<").replace("&gt;", ">")
            return cleantext.strip()
            
        for i in range(min(5, len(snippets), len(titles))):
            t = clean_html(titles[i])
            s = clean_html(snippets[i])
            results.append(f"- {t}: {s}")
            
        if not results:
            return "No search results found. DuckDuckGo may have rate-limited or blocked this request."
            
        return "\n".join(results)
    except Exception as e:
        return f"Search encountered an error: {e}"

if __name__ == "__main__":
    res = web_search("openclaw agent framework")
    print("RESULTS:")
    print(res)
