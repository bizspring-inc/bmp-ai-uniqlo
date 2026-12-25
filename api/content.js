// uniqlo.bmp.ai/content, /content/{slug}
// Supabase 기본 도메인(*.supabase.co)은 함수의 HTML 응답을 text/plain 으로 바꾸고 CSP sandbox 를 추가한다.
// 주소를 그대로 연결하면 브라우저가 HTML 코드를 글자로 표시하므로, 본문은 그대로 두고 응답 형식만 바로잡는다.
const UPSTREAM = "https://nntuztaehnywdbttrajy.supabase.co/functions/v1/geobh-content-page";

module.exports = async (req, res) => {
  const url = new URL(UPSTREAM);
  url.searchParams.set("slug", "uniqlo");
  const { content } = req.query;
  if (typeof content === "string" && content) url.searchParams.set("content", content);

  let upstream;
  let body;
  try {
    upstream = await fetch(url);
    body = await upstream.text();
  } catch (error) {
    console.error("[content] upstream fetch failed:", error);
    res.statusCode = 502;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.end("콘텐츠를 불러오지 못했습니다. 잠시 후 다시 시도해 주십시오.");
    return;
  }

  res.statusCode = upstream.status;
  res.setHeader(
    "Content-Type",
    upstream.ok
      ? "text/html; charset=utf-8"
      : upstream.headers.get("content-type") || "text/plain; charset=utf-8"
  );
  res.end(body);
};
