
document.addEventListener("DOMContentLoaded", function () {

    const $ = id => document.getElementById(id);

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, c => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[c]);
    }

    // 1. AKILLI MARKA ÖNERİLERİ

    const brandIdeas = {
        gida: ["Lezzet durağı", "Tatlı bir mola", "Her lokmada mutluluk"],
        moda: ["Tarzını keşfet", "Stilinin imzası", "Modanın yeni yüzü"],
        guzellik: ["Işıltını keşfet", "Kendine iyi bak", "Güzelliğin yeni hali"],
        teknoloji: ["Geleceği tasarla", "Yenilik seninle", "Teknolojinin yeni yüzü"],
        egitim: ["Birlikte öğrenelim", "Geleceğe ilk adım", "Bilgiyle yüksel"],
        spor: ["Gücünü keşfet", "Harekete geç", "Sınırlarını aş"],
        diger: ["Farkını ortaya koy", "Hayallerini gerçekleştir", "Yeni bir başlangıç"]
    };

    const brandForm = $("brandForm");

    if (brandForm) {
        brandForm.addEventListener("submit", function () {

            setTimeout(function () {

                const name = $("brandName").value.trim();
                const sector = $("sector").value;
                const personality = $("personality").value;

                const ideas = brandIdeas[sector] || brandIdeas.diger;

                const extra = document.createElement("div");
                extra.className = "result-card";

                extra.innerHTML = `
                    <h3>🧠 MARKORA Akıllı Marka Önerileri</h3>
                    <p><strong>${escapeHTML(name)}</strong> için yaratıcı öneriler:</p>

                    ${ideas.map((idea, i) => `
                        <div class="slogan-item">
                            ${i + 1}. ${escapeHTML(name)} – ${escapeHTML(idea)}!
                        </div>
                    `).join("")}

                    <p><strong>Marka tavsiyesi:</strong>
                    ${personality === "luxury"
                        ? "Zarif tasarımlar ve sade bir iletişim dili kullan."
                        : personality === "enerjik"
                        ? "Canlı renkler ve eğlenceli içeriklerle dikkat çek."
                        : personality === "dogal"
                        ? "Doğal renkler ve samimi görseller tercih et."
                        : personality === "kurumsal"
                        ? "Tutarlı, güvenilir ve profesyonel bir görünüm oluştur."
                        : "Modern tasarımlar ve yenilikçi içeriklerle öne çık."}
                    </p>
                `;

                const old = $("smartBrandIdeas");
                if (old) old.remove();

                extra.id = "smartBrandIdeas";
                $("resultContent").appendChild(extra);

            }, 0);

        });
    }

    // 2. LOGO SEMBOLLERİNİ GENİŞLET

    const symbolSelect = $("logoSymbol");

    if (symbolSelect) {
        const extraSymbols = [
            ["☾", "Ay"],
            ["☘", "Yonca"],
            ["♛", "Taç"],
            ["❋", "Çiçek"],
            ["♧", "Yaprak"],
            ["☆", "Yıldız"],
            ["⬡", "Altıgen"],
            ["✧", "Parıltı"],
            ["♢", "Elmas"],
            ["☁", "Bulut"],
            ["♫", "Müzik"],
            ["⌘", "Yaratıcılık"]
        ];

        extraSymbols.forEach(([symbol, label]) => {
            if (![...symbolSelect.options].some(o => o.value === symbol)) {
                const option = document.createElement("option");
                option.value = symbol;
                option.textContent = `${label} ${symbol}`;
                symbolSelect.appendChild(option);
            }
        });
    }

    // 3. SOSYAL MEDYA İÇERİĞİ

    const campaignForm = $("campaignForm");

    if (campaignForm) {

        campaignForm.addEventListener("submit", function () {

            setTimeout(function () {

                const name = $("campaignName").value.trim();
                const platform = $("campaignPlatform").value;
                const audience = $("campaignAudience").value.trim();
                const goal = $("campaignGoal").value;

                const captions = {
                    bilinirlik: "Bizi keşfetmeye hazır mısın? Yeni dünyamıza hoş geldin!",
                    satis: "Aradığın deneyim burada! Hemen keşfet ve fırsatları kaçırma!",
                    takipci: "Bizimle bu yolculuğa katıl. Takipte kal, yenilikleri kaçırma!",
                    urun: "Yeni ürünümüzle tanış! Senin için hazırladığımız yenilikleri keşfet!",
                    etkilesim: "Senin fikrin bizim için önemli! Yorumlarda düşüncelerini paylaş!"
                };

                const caption = captions[goal] || captions.bilinirlik;

                const content = `
                    ${name} ✨

                    ${caption}

                    Hedef kitle: ${audience}

                    #${name.replace(/[^a-zA-Z0-9]/g, "")}
                    #MARKORA #Marka #Keşfet
                `;

                const social = document.createElement("div");
                social.className = "result-card";
                social.id = "socialContent";

                social.innerHTML = `
                    <h3>📱 Sosyal Medya İçeriğin</h3>
                    <p><strong>Platform:</strong> ${escapeHTML(platform)}</p>

                    <div class="slogan-item">
                        ${escapeHTML(content).replace(/\n/g, "<br>")}
                    </div>

                    <button type="button" id="copySocial" class="generate-button">
                        📋 Gönderiyi Kopyala
                    </button>
                `;

                const old = $("socialContent");
                if (old) old.remove();

                $("campaignResult").appendChild(social);

                $("copySocial").addEventListener("click", async function () {
                    try {
                        await navigator.clipboard.writeText(content);
                        this.textContent = "✓ Kopyalandı!";
                    } catch (error) {
                        const area = document.createElement("textarea");
                        area.value = content;
                        document.body.appendChild(area);
                        area.select();
                        document.execCommand("copy");
                        area.remove();
                        this.textContent = "✓ Kopyalandı!";
                    }
                });

            }, 0);

        });
    }

    console.log("MARKORA EXTRA özellikleri yüklendi!");

});
