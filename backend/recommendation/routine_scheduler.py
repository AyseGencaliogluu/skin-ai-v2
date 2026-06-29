def create_am_pm_routine(routine_recommendations):
    if not routine_recommendations or not routine_recommendations.get("success"):
        return {
            "success": False,
            "morning": [],
            "evening": [],
            "notes": ["Öneriler oluşturulamadığı için rutin planlanamadı."]
        }

    recommendations = routine_recommendations.get("recommendations", [])

    morning = []
    evening = []

    for item in recommendations:
        time = item.get("time", "").lower()

        routine_item = {
            "name": item.get("name"),
            "reason": item.get("reason")
        }

        if "morning and evening" in time:
            morning.append(routine_item)
            evening.append(routine_item)
        elif "morning" in time:
            morning.append(routine_item)
        elif "evening" in time:
            evening.append(routine_item)
        else:
            evening.append(routine_item)

    return {
        "success": True,
        "morning": morning,
        "evening": evening,
        "notes": [
            "Sabah rutininde SPF önceliklidir.",
            "Akşam rutininde bariyer destekleyici ve yatıştırıcı içerikler kullanılabilir."
        ]
    }