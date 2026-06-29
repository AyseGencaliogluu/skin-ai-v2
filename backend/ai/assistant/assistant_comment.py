def generate_assistant_comment(skin_analysis, user_profile=None):
    if user_profile is None:
        user_profile = {}

    if not skin_analysis or not skin_analysis.get("success"):
        return (
            "Analiz tamamlanamadı.\n\n"
            "Yüzünüzün net göründüğü, iyi ışıkta çekilmiş bir fotoğraf yükleyin.\n\n"
            "Not: Bu uygulama medikal tanı koymaz; yalnızca görsel ön değerlendirme ve bakım önerisi sunar."
        )

    skin_type = skin_analysis.get("skin_type", "unknown")
    heuristic_skin_type = skin_analysis.get("heuristic_skin_type")
    concerns = skin_analysis.get("concerns", [])
    model_prediction = skin_analysis.get("model_prediction", {})
    confidence = model_prediction.get("confidence")

    sensitivity = user_profile.get("skin_sensitivity")
    pregnancy = user_profile.get("pregnancy")
    main_goal = user_profile.get("main_goal")

    skin_type_tr = {
        "dry": "kuru",
        "oily": "yağlı",
        "normal": "normal",
        "combination": "karma",
        "unknown": "belirlenemedi"
    }.get(skin_type, skin_type)

    heuristic_tr = {
        "dry": "kuru",
        "oily": "yağlı",
        "normal": "normal",
        "combination": "karma",
        "sensitive_or_redness_prone": "hassasiyete / kızarıklığa eğilimli",
        "unknown": "belirlenemedi"
    }.get(heuristic_skin_type, heuristic_skin_type)

    lines = []

    lines.append("Ön Bilgilendirme")
    lines.append("Bu sonuç, yüklenen fotoğraf üzerinden yapılan görsel bir ön analizdir. Medikal tanı yerine geçmez.")

    lines.append("\nCilt Tipi Değerlendirmesi")
    if confidence:
        lines.append(
            f"Model sonucuna göre cildiniz {skin_type_tr} cilt tipine yakın görünüyor. "
            f"Model güven skoru: %{round(confidence * 100, 1)}."
        )
    else:
        lines.append(f"Model sonucuna göre cildiniz {skin_type_tr} cilt tipine yakın görünüyor.")

    if heuristic_skin_type and heuristic_skin_type != skin_type:
        lines.append(
            f"Destekleyici metrik analizinde ise {heuristic_tr} özellikler de görülüyor. "
            "Bu nedenle sonuç tek bir etiket olarak değil, genel cilt eğilimi olarak değerlendirilmelidir."
        )

    lines.append("\nGözlemlenen Bulgular")
    if concerns:
        readable_concerns = []
        if "redness" in concerns:
            readable_concerns.append("kızarıklık eğilimi")
        if "texture_irregularity" in concerns:
            readable_concerns.append("doku düzensizliği")
        if "dullness" in concerns:
            readable_concerns.append("mat görünüm")
        lines.append("Fotoğrafta " + ", ".join(readable_concerns) + " sinyalleri görülebilir.")
    else:
        lines.append("Belirgin ek cilt problemi tespit edilmedi. Temel bakım rutini yeterli olabilir.")

    lines.append("\nBakım Yaklaşımı")
    if skin_type == "dry":
        lines.append("Nem bariyerini destekleyen nazik temizleyici ve yoğun nemlendirici ürünler öncelikli olabilir.")
    elif skin_type == "oily":
        lines.append("Hafif yapılı, komedojenik olmayan ve gözenekleri ağırlaştırmayan ürünler tercih edilebilir.")
    elif skin_type == "combination":
        lines.append("T bölgesinde yağlanma, yanaklarda kuruluk görülebileceği için dengeli ve hafif ürünler daha uygundur.")
    elif skin_type == "normal":
        lines.append("Temel temizlik, nemlendirme ve güneş koruması cilt dengesini korumaya yardımcı olabilir.")

    if "redness" in concerns:
        lines.append("Kızarıklık eğilimi için niasinamid, panthenol ve centella gibi yatıştırıcı içerikler destekleyici olabilir.")

    if "texture_irregularity" in concerns:
        lines.append("Doku düzensizliği için aktif içerikler düşük sıklıkla ve kontrollü şekilde kullanılmalıdır.")

    if "dullness" in concerns:
        lines.append("Mat görünüm için düzenli nemlendirme, yeterli su tüketimi ve gündüz SPF kullanımı önemlidir.")

    lines.append("\nDikkat Edilmesi Gerekenler")
    warnings = []

    if sensitivity == "yes":
        warnings.append("Hassasiyet bilgisi nedeniyle yüksek oranlı asitler, yoğun retinol ve parfümlü ürünler dikkatli kullanılmalıdır.")

    if pregnancy == "yes":
        warnings.append("Hamilelik bilgisi nedeniyle retinol gibi bazı aktif içeriklerden kaçınılmalıdır.")

    if warnings:
        lines.extend(warnings)
    else:
        lines.append("Yeni aktif içerikler rutine düşük sıklıkla eklenmeli ve cilt tepkisi gözlemlenmelidir.")

    if main_goal:
        lines.append("\nKişisel Hedef")
        lines.append(f"Belirttiğiniz hedef: {main_goal}. Rutin bu hedefe göre yatıştırma, bariyer desteği ve düzenli SPF üzerine kurulabilir.")

    return "\n".join(lines)