def generate_recommendations(skin_analysis, user_profile=None):
    if user_profile is None:
        user_profile = {}

    if not skin_analysis or not skin_analysis.get("success"):
        return {
            "success": False,
            "recommendations": [],
            "avoid": [],
            "notes": ["Cilt analizi tamamlanamadığı için öneri üretilemedi."]
        }

    skin_type = skin_analysis.get("skin_type")
    concerns = skin_analysis.get("concerns", [])

    sensitivity = user_profile.get("skin_sensitivity")
    pregnancy = user_profile.get("pregnancy")
    main_goal = user_profile.get("main_goal", "")

    recommendations = [
        {
            "name": "Nazik Temizleyici",
            "reason": "Cildi kurutmadan günlük temizlik sağlar.",
            "time": "morning and evening"
        },
        {
            "name": "Nemlendirici",
            "reason": "Cilt bariyerini destekler ve nem dengesini korur.",
            "time": "morning and evening"
        },
        {
            "name": "SPF 50 Güneş Koruyucu",
            "reason": "Gündüz UV koruması sağlar ve lekelenme riskini azaltır.",
            "time": "morning"
        }
    ]

    avoid = []
    notes = []

    if skin_type == "combination":
        recommendations.append({
            "name": "Hafif Jel Nemlendirici",
            "reason": "Karma ciltlerde T bölgesini ağırlaştırmadan nem sağlar.",
            "time": "morning"
        })

    if "redness" in concerns:
        recommendations.append({
            "name": "Niasinamid Serumu",
            "reason": "Kızarıklık görünümünü azaltmaya ve cilt bariyerini desteklemeye yardımcı olabilir.",
            "time": "evening"
        })
        recommendations.append({
            "name": "Centella / Panthenol Yatıştırıcı",
            "reason": "Cildi yatıştırmaya ve bariyeri desteklemeye yardımcı olabilir.",
            "time": "evening"
        })

    if "texture_irregularity" in concerns:
        recommendations.append({
            "name": "Düşük Sıklıklı Eksfoliasyon",
            "reason": "Doku düzensizliği için haftada 1-2 kez kontrollü kullanılabilir.",
            "time": "evening"
        })

    if "dullness" in concerns:
        recommendations.append({
            "name": "C Vitamini Serumu",
            "reason": "Mat görünümü azaltmaya ve daha aydınlık bir görünüm sağlamaya yardımcı olabilir.",
            "time": "morning"
        })

    if sensitivity == "yes":
        avoid.extend([
            "Yüksek oranlı asitler",
            "Yoğun retinol rutini",
            "Parfüm içeriği yüksek ürünler"
        ])
        notes.append("Hassasiyet bilgisi nedeniyle aktif içerikler düşük sıklıkla başlatılmalıdır.")

    if pregnancy == "yes":
        avoid.append("Retinol")
        notes.append("Hamilelik bilgisi nedeniyle retinol önerilmemelidir.")

    if "redness" in main_goal.lower() or "kızarıklık" in main_goal.lower():
        notes.append("Ana hedef kızarıklık kontrolü olduğu için yatıştırıcı ve bariyer destekleyici içerikler önceliklendirildi.")

    return {
        "success": True,
        "recommendations": recommendations,
        "avoid": avoid,
        "notes": notes
    }