/**
 * Sync Tool for Al-Ikhlas Global Footer
 * Reads /includes/footer.html and syncs it into /assets/js/footer.js
 * Usage: node sync_footer.js
 */
const fs = require('fs');
const path = require('path');

const footerHtmlPath = path.join(__dirname, 'includes', 'footer.html');
const footerJsPath = path.join(__dirname, 'assets', 'js', 'footer.js');

if (!fs.existsSync(footerHtmlPath)) {
    console.error('Error: includes/footer.html not found!');
    process.exit(1);
}

const footerHtml = fs.readFileSync(footerHtmlPath, 'utf8');

const jsContent = `/**
 * Global Dynamic Footer Loader for Al-Ikhlas Furniture Moving Website
 * - Fetches /includes/footer.html dynamically
 * - Falls back to embedded template on file:// or offline
 * - Universally injected into #global-footer
 */
(function () {
    const EMBEDDED_FOOTER_HTML = ${JSON.stringify(footerHtml)};

    function injectFooter(html) {
        const container = document.getElementById("global-footer");
        if (container) {
            container.outerHTML = html;
        }
    }

    function init() {
        if (!document.getElementById("global-footer")) return;
        if (window.location.protocol.startsWith("http")) {
            fetch("/includes/footer.html")
                .then(function(res) {
                    if (!res.ok) throw new Error("Network error");
                    return res.text();
                })
                .then(function(html) {
                    injectFooter(html);
                })
                .catch(function() {
                    injectFooter(EMBEDDED_FOOTER_HTML);
                });
        } else {
            injectFooter(EMBEDDED_FOOTER_HTML);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
`;

fs.writeFileSync(footerJsPath, jsContent, 'utf8');
console.log('✅ Synchronized successfully: /includes/footer.html -> /assets/js/footer.js');
