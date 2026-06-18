/**
 * Hàm phát âm từ vựng tiếng Nhật
 * @param {string} text - Từ tiếng Nhật (Kana hoặc Kanji) cần đọc
 */
function speekText(text) {
    // 1. Kiểm tra xem trình duyệt có hỗ trợ SpeechSynthesis không
    if (!('speechSynthesis' in window)) {
        alert("Trình duyệt của bạn không hỗ trợ phát âm. Hãy thử Chrome hoặc Edge!");
        return;
    }

    // 2. Hủy các yêu cầu đọc đang chạy (tránh đọc đè lên nhau)
    window.speechSynthesis.cancel();

    // 3. Khởi tạo đối tượng đọc
    const utterance = new SpeechSynthesisUtterance(text);

    // 4. Thiết lập ngôn ngữ: Ja-JP (Tiếng Nhật)
    utterance.lang = 'ja-JP';

    // 5. Cấu hình giọng đọc (Tùy chọn)
    utterance.rate = 0.85;  // Tốc độ (0.1 đến 10) - 0.8 là vừa phải cho người học
    utterance.pitch = 1;   // Độ cao của giọng (0 đến 2)
    utterance.volume = 1;  // Âm lượng (0 đến 1)

    // 6. Thực hiện phát âm
    window.speechSynthesis.speak(utterance);

    // Logic bổ sung: Hiệu ứng khi đang đọc (Ghi điểm UX)
    utterance.onstart = () => {
        console.log("Đang đọc: " + text);
        // Bạn có thể thêm class CSS để icon loa nhấp nháy ở đây
    };
}

const kanjiData = {
    Id: 5,
    Level: 0,
    Character: "五",
    Position: 5,
    SinoVietnamese: "ngũ",
    Meaning: "Có thể làm chữ kanji với năm que diêm không?",
    KunYomi: "いつ-つ",
    OnYomi: "ゴ",
    StrokeSvgPath: "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n\n<!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.0//EN\" \"http://www.w3.org/TR/2001/REC-SVG-20010904/DTD/svg10.dtd\" [\n<!ATTLIST g\nxmlns:kvg CDATA #FIXED \"http://kanjivg.tagaini.net\"\nkvg:element CDATA #IMPLIED\nkvg:variant CDATA #IMPLIED\nkvg:partial CDATA #IMPLIED\nkvg:original CDATA #IMPLIED\nkvg:part CDATA #IMPLIED\nkvg:number CDATA #IMPLIED\nkvg:tradForm CDATA #IMPLIED\nkvg:radicalForm CDATA #IMPLIED\nkvg:position CDATA #IMPLIED\nkvg:radical CDATA #IMPLIED\nkvg:phon CDATA #IMPLIED >\n<!ATTLIST path\nxmlns:kvg CDATA #FIXED \"http://kanjivg.tagaini.net\"\nkvg:type CDATA #IMPLIED >\n]>\n<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"109\" height=\"109\" viewBox=\"0 0 109 109\">\n<g id=\"kvg:StrokePaths_04e94\" style=\"fill:none;stroke:#000000;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;\">\n<g id=\"kvg:04e94\" kvg:element=\"五\">\n\t<g id=\"kvg:04e94-g1\" kvg:element=\"二\" kvg:part=\"1\" kvg:radical=\"tradit\">\n\t\t<g id=\"kvg:04e94-g2\" kvg:element=\"一\" kvg:radical=\"nelson\">\n\t\t\t<path id=\"kvg:04e94-s1\" kvg:type=\"㇐\" d=\"M31.75,23.15c2.8,0.67,5.54,0.42,8.36,0.12c9.3-0.99,22.18-2.4,34.14-3.21c2.49-0.17,5.04-0.33,7.5,0.2\"/>\n\t\t</g>\n\t</g>\n\t<path id=\"kvg:04e94-s2\" kvg:type=\"㇑a\" d=\"M55.75,25.25c0.62,1.25,1.02,3.01,0.5,5c-3.12,11.88-14,44.12-19.75,59\"/>\n\t<path id=\"kvg:04e94-s3\" kvg:type=\"㇕c\" d=\"M25.5,55.25c2.07,1.24,4.73,1.03,7,0.81c15.49-1.45,29.89-3.03,42.25-4.06c3-0.25,4.25,1.75,3.5,3.75c-2.24,5.96-6,20.75-7.75,31.5\"/>\n\t<g id=\"kvg:04e94-g3\" kvg:element=\"二\" kvg:part=\"2\" kvg:radical=\"tradit\">\n\t\t<path id=\"kvg:04e94-s4\" kvg:type=\"㇐\" d=\"M11.25,90.5c3.04,0.81,6.52,0.63,9.63,0.41c15.71-1.1,43.9-2.8,67.75-3.8c3.41-0.14,6.9-0.4,10.25,0.39\"/>\n\t</g>\n</g>\n</g>\n<g id=\"kvg:StrokeNumbers_04e94\" style=\"font-size:8;fill:#808080\">\n\t<text transform=\"matrix(1 0 0 1 24.50 24.13)\">1</text>\n\t<text transform=\"matrix(1 0 0 1 47.50 33.50)\">2</text>\n\t<text transform=\"matrix(1 0 0 1 18.50 57.50)\">3</text>\n\t<text transform=\"matrix(1 0 0 1 3.50 91.50)\">4</text>\n</g>\n</svg>\n"
};

const kanjiExamples = [
    { Id: 34, KanjiId: 5, Word: "五", Hiragana: "い", Meaning: "năm" },
    { Id: 35, KanjiId: 5, Word: "五つ", Hiragana: "いつつ", Meaning: "mồng 5" },
    { Id: 36, KanjiId: 5, Word: "五時", Hiragana: "ごじ", Meaning: "năm giờ" },
    { Id: 37, KanjiId: 5, Word: "五月", Hiragana: "ごがつ", Meaning: "có thể" },
    { Id: 38, KanjiId: 5, Word: "五日", Hiragana: "いつか", Meaning: "lần thứ 5" },
    { Id: 39, KanjiId: 5, Word: "五年", Hiragana: "ごねん", Meaning: "năm năm" },
    { Id: 40, KanjiId: 5, Word: "五人", Hiragana: "ごにん", Meaning: "năm người" },
    { Id: 41, KanjiId: 5, Word: "五歳", Hiragana: "ごさい", Meaning: "năm tuổi" }
];

function renderKanjiCard(data) {
    const container = document.getElementById("kanji-card");
    if (!container) {
        return;
    }

    const svgMatch = data.StrokeSvgPath.match(/<svg[\s\S]*<\/svg>/);
    const svgMarkup = svgMatch ? svgMatch[0] : "";

    container.innerHTML = `
        <div class="kanji-title">${data.Character}</div>
        <div class="kanji-meaning">${data.Meaning}</div>
        <div class="kanji-grid">
            <div><span>ID</span>${data.Id}</div>
            <div><span>Level</span>${data.Level}</div>
            <div><span>Position</span>${data.Position}</div>
            <div><span>Sino-Vietnamese</span>${data.SinoVietnamese}</div>
            <div><span>Kun Yomi</span>${data.KunYomi}</div>
            <div><span>On Yomi</span>${data.OnYomi}</div>
        </div>
        <div class="svg-wrap">${svgMarkup}</div>
    `;

    const svg = container.querySelector(".svg-wrap svg");
    if (!svg) {
        return;
    }

    svg.classList.add("svg-animate");
    const paths = svg.querySelectorAll("path");
    const speed = 220; // px per second
    const gap = 0.2;   // seconds between strokes
    let delay = 0;

    paths.forEach((path) => {
        const length = Math.ceil(path.getTotalLength());
        const duration = Math.max(0.35, length / speed);

        path.style.setProperty("--len", `${length}`);
        path.style.animationDuration = `${duration}s`;
        path.style.setProperty("--delay", `${delay}s`);

        delay += duration + gap;
    });

    container.addEventListener("click", () => {
        openKanjiModal(data);
    });
}

function openKanjiModal(data) {
    const overlay = document.getElementById("kanji-modal");
    const content = overlay ? overlay.querySelector(".modal-content") : null;
    const closeButton = overlay ? overlay.querySelector(".modal-close") : null;

    if (!overlay || !content) {
        return;
    }

    const svgMatch = data.StrokeSvgPath.match(/<svg[\s\S]*<\/svg>/);
    const svgMarkup = svgMatch ? svgMatch[0] : "";
    const examples = kanjiExamples.filter((item) => item.KanjiId === data.Id);

    const examplesMarkup = examples.map((item) => {
        return `
            <li class="example-item">
                <span class="example-word">${item.Word}</span>
                <span class="example-hira">(${item.Hiragana})</span>
                <span class="example-meaning">- ${item.Meaning}</span>
            </li>
        `;
    }).join("");

    content.innerHTML = `
        <div class="details-grid">
            <div class="detail-item">
                <div class="detail-label">Tu Kanji</div>
                <div class="detail-value">${data.Character}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Vi tri</div>
                <div class="detail-value">${data.Position}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Am han</div>
                <div class="detail-value">${data.SinoVietnamese}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Nghia</div>
                <div class="detail-value">${data.Meaning}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Kunyomi</div>
                <div class="detail-value kun">${data.KunYomi}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Onyomi</div>
                <div class="detail-value on">${data.OnYomi}</div>
            </div>
        </div>

        <div class="section-title">Cach viet</div>
        <div class="writing-row">
            <div class="svg-wrap">${svgMarkup}</div>
            <button class="rewrite-btn" type="button">Viet lai</button>
        </div>

        <div class="section-title">Vi du</div>
        <table class="example-table">
            <tbody>
                ${examples.map((item) => `
                    <tr>
                        <td>${item.Word}</td>
                        <td>${item.Hiragana}</td>
                        <td>${item.Meaning}</td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;

    overlay.classList.add("is-open");

    const modalSvg = content.querySelector(".svg-wrap svg");
    const replayButton = content.querySelector(".rewrite-btn");
    if (modalSvg) {
        const paths = modalSvg.querySelectorAll("path");
        const speed = 200;
        const gap = 0.2;

        const animateStrokes = () => {
            let delay = 0;
            modalSvg.classList.remove("svg-animate");
            paths.forEach((path) => {
                path.style.animation = "none";
                const length = Math.ceil(path.getTotalLength());
                path.style.setProperty("--len", `${length}`);
                path.style.strokeDasharray = `${length}`;
                path.style.strokeDashoffset = `${length}`;
            });
            void modalSvg.offsetWidth;
            modalSvg.classList.add("svg-animate");

            paths.forEach((path) => {
                path.style.animation = "";
                const length = Math.ceil(path.getTotalLength());
                const duration = Math.max(0.35, length / speed);

                path.style.setProperty("--len", `${length}`);
                path.style.animationDuration = `${duration}s`;
                path.style.setProperty("--delay", `${delay}s`);

                delay += duration + gap;
            });
        };

        animateStrokes();
        if (replayButton) {
            replayButton.addEventListener("click", animateStrokes);
        }
    }

    const handleClose = () => {
        overlay.classList.remove("is-open");
        overlay.removeEventListener("click", onOverlayClick);
        if (closeButton) {
            closeButton.removeEventListener("click", handleClose);
        }
        document.removeEventListener("keydown", onEsc);
    };

    const onOverlayClick = (event) => {
        if (event.target === overlay) {
            handleClose();
        }
    };

    const onEsc = (event) => {
        if (event.key === "Escape") {
            handleClose();
        }
    };

    overlay.addEventListener("click", onOverlayClick);
    if (closeButton) {
        closeButton.addEventListener("click", handleClose);
    }
    document.addEventListener("keydown", onEsc);
}

renderKanjiCard(kanjiData);