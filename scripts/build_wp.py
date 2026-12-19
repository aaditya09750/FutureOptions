"""Zero-dependency WordPress & Elementor template bundler for Future Options Consulting Ltd."""

from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
INDEX_HTML = ROOT / "index.html"
CSS_FILE = ROOT / "assets" / "css" / "style.css"
JS_FILE = ROOT / "assets" / "js" / "main.js"
WP_DIR = ROOT / "wordpress-template"

BODY_OUT = WP_DIR / "index-body.html"
ELEMENTOR_OUT = WP_DIR / "elementor-single-file.html"

FO_URL_BLOCK = """<script>
window.FO_CONSULT_URL = window.FO_CONSULT_URL || "";
window.FO_DEMO_URL = window.FO_DEMO_URL || "";
window.FO_PROFILE_URL = window.FO_PROFILE_URL || "";
window.FO_JOBS_URL = window.FO_JOBS_URL || "";
window.FO_CANDIDATE_URL = window.FO_CANDIDATE_URL || "";
window.FO_RESOURCES_URL = window.FO_RESOURCES_URL || "";
window.FO_PRIVACY_URL = window.FO_PRIVACY_URL || "";
window.FO_COOKIES_URL = window.FO_COOKIES_URL || "";
window.FO_WP_MEDIA = {
  "assets/logo.png": "https://futureoptions.org/wp-content/uploads/2026/11/logo.png",
  "assets/logo-white.png": "https://futureoptions.org/wp-content/uploads/2026/12/logo-white.png",
  "assets/images/hero-boardroom.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/hero-boardroom.jpg",
  "assets/images/hero-consulting.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/hero-consulting.jpg",
  "assets/images/hero (1).jpg": "https://futureoptions.org/wp-content/uploads/2026/12/hero-1.jpg",
  "assets/images/recruitment-headhunting.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/recruitment-headhunting.jpg",
  "assets/images/outsourcing-payroll.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/outsourcing-payroll.jpg",
  "assets/images/organisational-development.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/organisational-development.jpg",
  "assets/images/strategic-planning.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/strategic-planning.jpg",
  "assets/images/careers-more-jobs.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/careers-more-jobs.jpg",
  "assets/images/who-we-are-director.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/who-we-are-director.jpg",
  "assets/images/kampala-workshop.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/kampala-workshop.jpg",
  "assets/images/smart-tracker.png": "https://futureoptions.org/wp-content/uploads/2026/12/smart-tracker.png",
  "assets/images/client-partnerships-bg.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/client-partnerships-bg.jpg",
  "assets/images/ai-skills-workshop.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/ai-skills-workshop.jpg",
  "assets/images/jobs-section-bg.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/jobs-section-bg.jpg",
  "assets/images/clients/abi.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/abi.jpg",
  "assets/images/clients/windle.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/windle.jpg",
  "assets/images/clients/eacop.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/eacop.jpg",
  "assets/images/clients/bujagali.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/bujagali.jpg",
  "assets/images/clients/cosl.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/cosl.jpg",
  "assets/images/clients/use.jpg": "https://futureoptions.org/wp-content/uploads/2026/12/use.jpg"
};
(function () {
  var map = window.FO_WP_MEDIA || {};
  document.querySelectorAll(".foh-page img[src], img[src]").forEach(function (img) {
    var src = img.getAttribute("src");
    if (map[src]) img.setAttribute("src", map[src]);
  });
  document.querySelectorAll("[data-preview-img]").forEach(function (node) {
    var raw = node.getAttribute("data-preview-img");
    if (map[raw]) node.setAttribute("data-preview-img", map[raw]);
  });
})();
</script>"""


def extract_body(html_text: str) -> str:
    match = re.search(
        r"<body[^>]*>(.*?)<script\s+src=\"assets/vendor/gsap\.min\.js\"",
        html_text,
        flags=re.DOTALL,
    )
    if not match:
        raise RuntimeError("Could not extract <body> content from index.html")
    return match.group(1).strip()


def build() -> None:
    html_text = INDEX_HTML.read_text(encoding="utf-8")
    css_text = CSS_FILE.read_text(encoding="utf-8")
    js_text = JS_FILE.read_text(encoding="utf-8")

    body_html = extract_body(html_text)
    BODY_OUT.write_text(body_html + "\n", encoding="utf-8")

    elementor_parts = [
        "<!-- Future Options Consulting Ltd. — Single-File WordPress / Elementor Canvas Template -->",
        '<link rel="preconnect" href="https://fonts.googleapis.com">',
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap">',
        '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css">',
        "<style>",
        css_text,
        "</style>",
        '<div class="foh-page foh-root" id="foh-wp-page">',
        body_html,
        "</div>",
        FO_URL_BLOCK,
        '<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>',
        '<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>',
        '<script src="https://cdn.jsdelivr.net/npm/lenis@1.0.33/dist/lenis.min.js"></script>',
        '<script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>',
        "<script>",
        js_text,
        "</script>",
    ]
    ELEMENTOR_OUT.write_text("\n".join(elementor_parts) + "\n", encoding="utf-8")

    print(f"Built {BODY_OUT} ({len(body_html)} chars)")
    print(f"Built {ELEMENTOR_OUT} ({ELEMENTOR_OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    build()
