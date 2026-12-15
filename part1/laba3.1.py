import re
import json
import statistics
from collections import Counter

import requests
from bs4 import BeautifulSoup

URL = "https://24afisha.by/ru/gomel/events/kino"
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                  "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept-Language": "ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7",
}


def parse_events(html):
    soup = BeautifulSoup(html, "html.parser")
    events = []

    for card in soup.select(".gu24-event.events-afisha-li"):
        # 1. Название
        title_elem = card.select_one(".gu24-event__name")
        title = title_elem.get_text(strip=True) if title_elem else "Не указано"

        # 2. Дата
        date_elem = card.select_one(".gu24-event__date")
        date = date_elem.get_text(strip=True) if date_elem else "Не указано"

        # 3. Место (на киноафише его нет, ставим заглушку)
        place_elem = card.select_one(".gu24-event__place")
        place = place_elem.get_text(strip=True) if place_elem else "Кинотеатры Гомеля"

        # 4. Цена (ищем числа с точкой во всем тексте карточки)
        card_text = card.get_text(" ", strip=True)
        prices = []
        for match in re.findall(r'\d+\.\d+', card_text):
            val = float(match)
            if not (1900 < val < 2100):  # отсеиваем годы
                prices.append(val)

        pmin = min(prices) if prices else None
        pmax = max(prices) if prices else None

        # 5. Возраст (ищем в тексте, например "6+", "16+")
        age_match = re.search(r'\b\d{1,2}\+', card_text)
        age = age_match.group(0) if age_match else "Не указано"

        events.append({
            "title": title,
            "datetime": date,
            "place": place,
            "price_min": pmin,
            "price_max": pmax,
            "age_limit": age,
        })

    return events


def analyze(events):
    prices = [e["price_min"] for e in events if e["price_min"] is not None]
    if not prices:
        return {"error": "Нет цен"}

    places = Counter(e["place"] for e in events if e["place"] != "Не указано")
    busiest_place, busiest_cnt = places.most_common(1)[0] if places else ("Неизвестно", 0)

    most_expensive = max(events, key=lambda e: e["price_max"] or 0)
    cheapest = min(events, key=lambda e: e["price_min"] if e["price_min"] is not None else 10 ** 9)

    return {
        "count": len(events),
        "min_price": min(prices),
        "max_price": max(prices),
        "avg_price": round(statistics.mean(prices), 2),
        "busiest_place": busiest_place,
        "busiest_place_events": busiest_cnt,
        "most_expensive_event": most_expensive["title"],
        "most_expensive_price": most_expensive["price_max"],
        "cheapest_event": cheapest["title"],
        "cheapest_price": cheapest["price_min"],
    }


if __name__ == "__main__":
    print(f"Загрузка {URL}...")
    resp = requests.get(URL, headers=HEADERS, timeout=15)

    if resp.status_code == 200:
        events = parse_events(resp.text)
        print(f"Найдено {len(events)} событий.")
    else:
        print(f"Ошибка загрузки: статус {resp.status_code}")
        events = []

    if not events:
        print("События не найдены.")
    else:
        summary = analyze(events)

        result = {"events": events, "summary": summary}

        with open("../events.json", "w", encoding="utf-8") as f:
            json.dump(result, f, ensure_ascii=False, indent=2)

        print("\nСтатистика:")
        print(json.dumps(summary, ensure_ascii=False, indent=4))
        print("\nРезультат сохранён в events.json")