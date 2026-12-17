
document.addEventListener("DOMContentLoaded", function () {

    const $ = id => document.getElementById(id);

    const form = $("brandForm");
    const result = $("result");
    const resultContent = $("resultContent");
    const campaignForm = $("campaignForm");
    const campaignResult = $("campaignResult");

    if (!form || !result || !resultContent) {
        console.error("MARKORA: HTML elemanları bulunamadı.");
        return;
    }

    let currentBrandName = "";

    const palettes = {
        modern: ["#7545E8", "#FF6B91", "#29213D", "#F5D76E"],
        luxury: ["#202020", "#C5A46D", "#E8DDC7", "#FFFFFF"],
        enerjik: ["#FF6B35", "#FF3D81", "#7545E8", "#FFD23F"],
        dogal: ["#476B50", "#A8B98A", "#E8DCC5", "#8B684A"],
        kurumsal: ["#173B63", "#3976A8", "#D8E5EF", "#FFFFFF"]
    };

    const sectorIdeas = {
        gida: "Lezzet, kalite ve keyif odaklı marka kimliği.",
        moda: "Özgün tarz ve estetik anlayış.",
        guzellik: "Güzellik, bakım ve özgüven.",
        teknoloji: "Yenilikçi çözümler ve gelecek teknolojileri.",
        egitim: "Bilgi, gelişim ve öğrenme.",
        spor: "Enerji, hareket ve sağlıklı yaşam.",
        diger: "Özgün fikirleri bir araya getiren marka."
    };

    const audienceIdeas = {
        gencler: "Genç, dinamik ve trendleri takip eden iletişim dili.",
        yetiskinler: "İhtiyaçlara ve günlük yaşama odaklanan iletişim dili.",
        cocuklar: "Renkli, eğlenceli ve güven veren iletişim dili.",
        profesyoneller: "Uzmanlık, kalite ve güven odaklı iletişim dili.",
        herkes: "Herkese hitap eden kapsayıcı iletişim dili."
    };

    const personalityIdeas = {
        modern: "Yenilikçi, vizyoner, özgün ve cesur.",
        luxury: "Zarif, seçkin, sofistike ve prestijli.",
        enerjik: "Eğlenceli, hareketli, yaratıcı ve samimi.",
        dogal: "İçten, güvenilir, sade ve doğayla uyumlu.",
        kurumsal: "Profesyonel, güvenilir, disiplinli ve güçlü."
    };

    const slogans = {
        gida: ["Her Lezzette Bir Hikâye!", "Mutluluğun En Güzel Hâli.", "Hayatın Tadını Keşfet!"],
        moda: ["Tarzın, Senin İmzan.", "Kendini Tarzınla Anlat!", "Sınırları Stil ile Aş."],
        guzellik: ["Güzelliğin Sana Özel.", "Kendinin En Güzel Hâli.", "Işıltınla Fark Yarat!"],
        teknoloji: ["Gelecek Şimdi Başlıyor.", "Hayallerden Gerçeğe Teknoloji.", "Yeniliğin Bir Adım Ötesi."],
        egitim: ["Geleceğini Bugün Keşfet.", "Bilgiyle Sınırları Aş.", "Her Gün Yeni Bir Başlangıç."],
        spor: ["Hareket Et, Fark Yarat!", "Gücünü Keşfet.", "Hayatın Ritmini Yakala!"],
        diger: ["Farklı Ol, İz Bırak.", "Hayallerine Kimlik Kazandır.", "Senin Fikrin, Senin Dünyan."]
    };

    function safeText(value) {
        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    function generateSWOT(sector, personality, audience) {

        const data = {
            gida: ["Lezzet ve kalite odaklı yaklaşım.", "Online sipariş ve yeni ürünlerle büyüme.", "Yoğun rekabet."],
            moda: ["Özgün tasarım.", "Dijital mağazalarla büyüme.", "Değişen moda trendleri."],
            guzellik: ["Bakım ihtiyaçlarına hitap etme.", "Yeni ürün ve dijital tanıtım fırsatları.", "Yoğun rekabet."],
            teknoloji: ["Yenilikçi çözümler.", "Dijital dönüşüm.", "Hızlı teknolojik değişim."],
            egitim: ["Bilgi ve gelişime katkı.", "Online eğitim fırsatları.", "Artan platform rekabeti."],
            spor: ["Sağlıklı yaşamı destekleme.", "Yeni spor trendleri.", "Sektör rekabeti."],
            diger: ["Özgün fikirlerle farklılaşma.", "Yeni müşteri gruplarına ulaşma.", "Pazar belirsizlikleri."]
        };

        const strengths = {
            modern: "Yenilikçi marka kimliği.",
            luxury: "Prestijli marka algısı.",
            enerjik: "Dinamik marka iletişimi.",
            dogal: "Samimi marka yaklaşımı.",
            kurumsal: "Profesyonel marka imajı."
        };

        const weaknesses = {
            gencler: "Genç kitlenin değişen beklentileri.",
            yetiskinler: "Farklılaşan müşteri ihtiyaçları.",
            cocuklar: "Ailelerin güven beklentileri.",
            profesyoneller: "Yüksek kalite beklentisi.",
            herkes: "Geniş hedef kitleye ulaşma zorluğu."
        };

        const selected = data[sector] || data.diger;

        return {
            strength: strengths[personality] + " " + selected[0],
            weakness: weaknesses[audience],
            opportunity: selected[1],
            threat: selected[2]
        };
    }

    // MARKA OLUŞTURMA

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        try {
            const brandName = $("brandName").value.trim();
            const sector = $("sector").value;
            const audience = $("audience").value;
            const personality = $("personality").value;
            const description = $("description").value.trim();

            if (!brandName || !sector || !audience || !personality || !description) {
                alert("Lütfen bütün alanları doldur!");
                return;
            }

            currentBrandName = brandName;

            const colors = palettes[personality] || palettes.modern;
            const swot = generateSWOT(sector, personality, audience);
            const brandSlogans = slogans[sector] || slogans.diger;

            resultContent.innerHTML = `
                <div class="result-card">
                    <h3>🏷️ Marka Tanıtımı</h3>
                    <h2>${safeText(brandName)}</h2>
                    <p>${safeText(description)}</p>
                    <p><strong>Marka Konsepti:</strong> ${sectorIdeas[sector]}</p>
                </div>

                <div class="result-card">
                    <h3>✨ Marka Sloganları</h3>
                    ${brandSlogans.map(s => `<div class="slogan-item">${safeText(s)}</div>`).join("")}
                </div>

                <div class="result-card">
                    <h3>🎨 Marka Renk Paleti</h3>
                    <div class="palette">
                        ${colors.map(color => `
                            <div class="palette-color" style="background-color:${color}">
                                ${color}
                            </div>
                        `).join("")}
                    </div>
                </div>

                <div class="result-card">
                    <h3>💎 Marka Kişiliği</h3>
                    <p>${personalityIdeas[personality]}</p>
                    <p><strong>Hedef Kitle:</strong> ${audienceIdeas[audience]}</p>
                </div>

                <div class="result-card">
                    <h3>🖌️ Logo Tasarım Fikri</h3>
                    <div class="logo-idea">${safeText(brandName)}</div>
                    <p>Markana özel, sade ve akılda kalıcı logo tasarımı.</p>
                </div>

                <div class="result-card">
                    <h3>📢 İletişim Stratejisi</h3>
                    <p>${audienceIdeas[audience]} Sosyal medya ve dijital kampanyalarla desteklenmelidir.</p>
                </div>

                <div class="result-card">
                    <h3>📊 SWOT Marka Analizi</h3>
                    <div class="swot-grid">
                        <div class="swot-item strength">
                            <h4>💪 Güçlü Yönler</h4>
                            <p>${safeText(swot.strength)}</p>
                        </div>
                        <div class="swot-item weakness">
                            <h4>⚠️ Zayıf Yönler</h4>
                            <p>${safeText(swot.weakness)}</p>
                        </div>
                        <div class="swot-item opportunity">
                            <h4>🚀 Fırsatlar</h4>
                            <p>${safeText(swot.opportunity)}</p>
                        </div>
                        <div class="swot-item threat">
                            <h4>🛡️ Tehditler</h4>
                            <p>${safeText(swot.threat)}</p>
                        </div>
                    </div>
                </div>
            `;

            $("logoStyle").value = "modern";
            $("logoSymbol").value = "✦";
            $("logoColor").value = colors[0];
            $("logoSubtitle").value = "CREATE YOUR IDENTITY";

            updateLogoPreview();

            form.hidden = true;
            result.hidden = false;

            result.scrollIntoView({ behavior: "smooth", block: "start" });

        } catch (error) {
            console.error("Marka oluşturma hatası:", error);
            alert("Bir hata oluştu. Tarayıcı konsolunu kontrol et.");
        }
    });

    // LOGO TASARIMI

    function getLogoSettings() {
        return {
            name: currentBrandName || "MARKORA",
            style: $("logoStyle").value,
            symbol: $("logoSymbol").value,
            color: $("logoColor").value,
            subtitle: $("logoSubtitle").value.trim()
        };
    }

    function updateLogoPreview() {
        const settings = getLogoSettings();
        const preview = $("logoPreview");

        const styles = {
            modern: ["#F2EDFF", settings.color, "#77718A"],
            colorful: ["#FFF0F6", "#FF6B91", "#8B5270"],
            luxury: ["#202020", settings.color, "#C5A46D"],
            natural: ["#EEF3E9", settings.color, "#62765D"]
        };

        const selected = styles[settings.style] || styles.modern;

        preview.style.background = selected[0];

        preview.innerHTML = `
            <div class="logo-art logo-style-${settings.style}">
                <div class="logo-symbol" style="color:${selected[1]}">${safeText(settings.symbol)}</div>
                <div class="logo-word" style="color:${settings.color}">${safeText(settings.name)}</div>
                <div class="logo-subtitle" style="color:${selected[2]}">${safeText(settings.subtitle)}</div>
            </div>
        `;
    }

    ["updateLogo", "logoStyle", "logoSymbol", "logoColor", "logoSubtitle"].forEach(id => {
        const element = $(id);
        if (element) {
            element.addEventListener(
                id === "updateLogo" ? "click" : id === "logoColor" || id === "logoSubtitle" ? "input" : "change",
                updateLogoPreview
            );
        }
    });

    // PNG İNDİRME

    $("downloadLogo").addEventListener("click", function() {
        const settings = getLogoSettings();
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        canvas.width = 1200;
        canvas.height = 800;

        const backgrounds = {
            modern: "#F2EDFF",
            colorful: "#FFF0F6",
            luxury: "#202020",
            natural: "#EEF3E9"
        };

        const subtitleColors = {
            modern: "#77718A",
            colorful: "#8B5270",
            luxury: "#C5A46D",
            natural: "#62765D"
        };

        ctx.fillStyle = backgrounds[settings.style] || backgrounds.modern;
        ctx.fillRect(0, 0, 1200, 800);

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = settings.color;
        ctx.font = "100px Arial";
        ctx.fillText(settings.symbol, 600, 250);

        let size = 90;
        const family = settings.style === "luxury" || settings.style === "natural" ? "Georgia" : "Arial";

        do {
            ctx.font = `bold ${size}px ${family}`;
            if (ctx.measureText(settings.name).width <= 1000) break;
            size -= 4;
        } while (size > 25);

        ctx.fillStyle = settings.color;
        ctx.fillText(settings.name, 600, 410);

        if (settings.subtitle) {
            ctx.fillStyle = subtitleColors[settings.style] || "#77718A";
            ctx.font = "bold 24px Arial";
            ctx.fillText(settings.subtitle.toUpperCase(), 600, 500);
        }

        const link = document.createElement("a");
        link.download = "marka_logo.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    });

    // PDF / YAZDIRMA

    $("downloadPDF").addEventListener("click", function() {
        const oldTitle = document.title;
        document.title = currentBrandName + " - MARKORA Marka Raporu";
        window.print();
        document.title = oldTitle;
    });

    // YENİ MARKA

    $("newBrand").addEventListener("click", function() {
        form.reset();
        resultContent.innerHTML = "";
        result.hidden = true;
        form.hidden = false;
        currentBrandName = "";

        $("olustur").scrollIntoView({ behavior: "smooth" });
    });

    // REKLAM KAMPANYASI

    if (campaignForm && campaignResult) {

        const goals = {
            bilinirlik: "Marka bilinirliğini artırmak.",
            satis: "Satışları artırmak.",
            takipci: "Yeni takipçiler kazanmak.",
            urun: "Yeni ürünü tanıtmak.",
            etkilesim: "Etkileşim kazanmak."
        };

        const tones = {
            samimi: "Samimi ve sıcak",
            profesyonel: "Profesyonel",
            eglenceli: "Eğlenceli ve enerjik",
            luxury: "Lüks ve prestijli"
        };

        campaignForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const name = $("campaignName").value.trim();
            const platform = $("campaignPlatform").value;
            const goal = $("campaignGoal").value;
            const audience = $("campaignAudience").value.trim();
            const tone = $("campaignTone").value;

            if (!name || !platform || !goal || !audience || !tone) {
                alert("Lütfen bütün reklam alanlarını doldur.");
                return;
            }

            const adText = `${name} ile hayalindeki deneyimi keşfet! Özel dünyamıza katıl, farkı hisset ve şimdi keşfet! ✨`;

            campaignResult.innerHTML = `
                <div class="result-card">
                    <h3>📢 Reklam Kampanyan Hazır!</h3>
                    <h2>${safeText(name)}</h2>
                    <p><strong>Platform:</strong> ${safeText(platform)}</p>
                    <p><strong>Kampanya Amacı:</strong> ${goals[goal]}</p>
                    <p><strong>Hedef Kitle:</strong> ${safeText(audience)}</p>
                    <p><strong>Reklam Tarzı:</strong> ${tones[tone]}</p>
                </div>

                <div class="result-card">
                    <h3>✨ Reklam Metni</h3>
                    <p>${safeText(adText)}</p>
                    <button type="button" id="copyAd" class="generate-button">📋 Reklam Metnini Kopyala</button>
                </div>
            `;

            campaignResult.hidden = false;

            $("copyAd").addEventListener("click", async function() {
                try {
                    await navigator.clipboard.writeText(adText);
                    this.textContent = "✓ Kopyalandı!";
                } catch (error) {
                    const area = document.createElement("textarea");
                    area.value = adText;
                    document.body.appendChild(area);
                    area.select();
                    document.execCommand("copy");
                    area.remove();
                    this.textContent = "✓ Kopyalandı!";
                }
            });

            campaignResult.scrollIntoView({ behavior: "smooth" });
        });
    }

    console.log("MARKORA başarıyla yüklendi!");

});
