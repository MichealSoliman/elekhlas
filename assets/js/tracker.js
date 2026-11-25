/**
 * نظام التتبع الذكي لموقع شركة الإخلاص لنقل الأثاث
 * Al-Ikhlas Smart Conversion & Visitor Tracker
 * - يتتبع الزيارات الحقيقية، والزوار الفريدين
 * - يتتبع نقرات أزرار الاتصال الهاتفي ونقرات الواتساب
 * - يعمل بخفة وبدون أي تأثير على سرعة الموقع أو السيو
 */
(function () {
    'use strict';

    if (window.__ek_tracker_loaded) return;
    window.__ek_tracker_loaded = true;

    // مسار معالج التتبع
    const ENDPOINT = '/analytics/track.php';

    // فحص تخطي التتبع عند الحاجة
    if (window.location.search.includes('no_track=1')) {
        return;
    }

    // توليد أو جلب معرف الزائر الدائم (Unique Visitor ID)
    function getVisitorId() {
        let vid = null;
        try {
            vid = localStorage.getItem('_ek_vid');
            if (!vid) {
                vid = 'v_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 9);
                localStorage.setItem('_ek_vid', vid);
            }
        } catch (e) {
            vid = 'v_' + Math.random().toString(36).substr(2, 12);
        }
        return vid;
    }

    // توليد أو جلب معرف الجلسة الحالية (Session ID)
    function getSessionId() {
        let sid = null;
        try {
            sid = sessionStorage.getItem('_ek_sid');
            if (!sid) {
                sid = 's_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 9);
                sessionStorage.setItem('_ek_sid', sid);
            }
        } catch (e) {
            sid = 's_' + Math.random().toString(36).substr(2, 12);
        }
        return sid;
    }

    // استخراج معلمات الحملات الإعلانية (UTM)
    function getUTMParams() {
        const params = new URLSearchParams(window.location.search);
        return {
            source: params.get('utm_source') || '',
            medium: params.get('utm_medium') || '',
            campaign: params.get('utm_campaign') || ''
        };
    }

    // إرسال الحدث إلى السيرفر
    function sendEvent(eventType, metaData) {
        try {
            const utm = getUTMParams();
            const payload = {
                event_type: eventType,
                visitor_id: getVisitorId(),
                session_id: getSessionId(),
                page_url: window.location.pathname,
                page_title: document.title || '',
                referrer: document.referrer || 'Direct (مباشر)',
                utm_source: utm.source,
                utm_medium: utm.medium,
                utm_campaign: utm.campaign,
                meta: metaData || {}
            };

            const dataString = JSON.stringify(payload);

            if (navigator.sendBeacon) {
                const blob = new Blob([dataString], { type: 'application/json' });
                navigator.sendBeacon(ENDPOINT, blob);
            } else if (window.fetch) {
                fetch(ENDPOINT, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: dataString,
                    keepalive: true
                }).catch(function () {});
            } else {
                const xhr = new XMLHttpRequest();
                xhr.open('POST', ENDPOINT, true);
                xhr.setRequestHeader('Content-Type', 'application/json');
                xhr.send(dataString);
            }
        } catch (err) {
            // صامت تماماً حتى لا يؤثر على تجربة المستخدم
        }
    }

    // واجهة برمجية عامة
    window.ekTrack = sendEvent;

    // 1. تسجيل زيارة الصفحة فور اكتمال التحميل
    let pageviewSent = false;
    function trackPageView() {
        if (pageviewSent) return;
        pageviewSent = true;
        sendEvent('pageview', {
            screen_width: window.innerWidth,
            screen_height: window.innerHeight
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', trackPageView);
    } else {
        trackPageView();
    }

    // 2. تتبع النقرات على أزرار الاتصال والواتساب تلقائياً
    let lastClickTime = 0;
    document.addEventListener('click', function (e) {
        // منع التكرار السريع في أقل من 750 مللي ثانية
        const now = Date.now();
        if (now - lastClickTime < 750) return;

        // البحث عن الرابط المضغوط أو أقرب عنصر أب
        const targetLink = e.target.closest('a');
        if (!targetLink) return;

        const href = targetLink.getAttribute('href') || '';
        const linkText = (targetLink.innerText || targetLink.getAttribute('aria-label') || targetLink.getAttribute('title') || '').trim();

        // فحص إذا كان اتصال هاتفي
        if (href.startsWith('tel:')) {
            lastClickTime = now;
            sendEvent('call_click', {
                number: href.replace('tel:', '').trim(),
                button_text: linkText || 'زر اتصال',
                classes: targetLink.className || ''
            });
            return;
        }

        // فحص إذا كان واتساب
        if (href.includes('wa.me') || href.includes('whatsapp.com')) {
            lastClickTime = now;
            sendEvent('whatsapp_click', {
                target: href,
                button_text: linkText || 'زر واتساب',
                classes: targetLink.className || ''
            });
            return;
        }
    }, true);

})();
