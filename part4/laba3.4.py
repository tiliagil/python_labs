import pandas as pd
import numpy as np
import plotly.express as px

df = pd.read_csv("../train_and_test2.csv")

print(df.info())
print(df.describe(include="all"))
print(df.isna().sum())


cat_cols = ["Sex", "Embarked", "Pclass"]
num_cols = [c for c in df.select_dtypes(include=np.number).columns if c not in cat_cols]

for c in num_cols:
    df[c] = df[c].fillna(df[c].median())
for c in cat_cols:
    if not df[c].mode().empty:
        df[c] = df[c].fillna(df[c].mode()[0])

before = len(df)
df = df.drop_duplicates()
print(f"Удалено дубликатов: {before - len(df)}")

corr = df[num_cols].corr()
print(corr.round(2))

df["FamilySize"] = df["sibsp"] + df["Parch"] + 1

main_cat = "Pclass"
key_num = "Fare"

group_stats = df.groupby(main_cat)[key_num].agg(["count", "mean", "median"])
print(group_stats.round(2))

pivot = df.pivot_table(index=main_cat, values=key_num, aggfunc=["count", "mean", "median"])
print(pivot.round(2))

filtered = df[df[key_num] > df[key_num].median()]
top5 = filtered.nlargest(5, key_num)[["Passengerid", main_cat, key_num]]
print(top5)

TEMPLATE = "plotly_white"

# График 1: бар ИЗ СВОДНОЙ ТАБЛИЦЫ
bar_data = pivot[("mean", key_num)].reset_index()
bar_data.columns = [main_cat, "mean_fare"]
fig1 = px.bar(bar_data, x=main_cat, y="mean_fare",
              title="Средняя стоимость билета по классам (из сводной таблицы)",
              text_auto=".2f",
              labels={main_cat: "Класс", "mean_fare": "Средняя цена"})
fig1.update_layout(template=TEMPLATE, xaxis_title="Класс", yaxis_title="Средняя цена")
fig1.write_html("chart1_bar.html")
fig1.show()

#  График 2: box
fig2 = px.box(df, x=main_cat, y=key_num,
              title="Распределение цены билета по классам",
              labels={main_cat: "Класс", key_num: "Цена"})
fig2.update_layout(template=TEMPLATE, xaxis_title="Класс", yaxis_title="Цена")
fig2.write_html("chart2_box.html")
fig2.show()

#  График 3: scatter с трендом
fig3 = px.scatter(df, x="Age", y="Fare", trendline="ols",
                  title="Зависимость цены билета от возраста",
                  labels={"Age": "Возраст", "Fare": "Цена"})
fig3.update_layout(template=TEMPLATE, xaxis_title="Возраст", yaxis_title="Цена")
fig3.write_html("chart3_scatter.html")
fig3.show()

#  График 4: heatmap
heat = df.pivot_table(index=main_cat, values=key_num, aggfunc="mean").reset_index()
fig4 = px.imshow(heat.set_index(main_cat).T,
                 text_auto=".2f",
                 title="Тепловая карта: средняя цена по классам",
                 labels=dict(x="Класс", y="Показатель", color="Средняя цена"),
                 aspect="auto")
fig4.update_layout(template=TEMPLATE, xaxis_title="Класс", yaxis_title="Показатель")
fig4.write_html("chart4_heat.html")
fig4.show()