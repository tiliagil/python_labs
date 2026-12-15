import numpy as np
import matplotlib.pyplot as plt
from scipy.interpolate import make_interp_spline
from scipy import optimize, integrate

hours = np.arange(0, 24, dtype=float)
temp = np.array([
    18.2, 17.5, np.nan, 16.9, 17.3, 19.1, 21.0, 23.4,
    np.nan, 25.8, 27.1, 28.0, 27.6, np.nan, 25.2, 23.8,
    22.1, 20.5, np.nan, 18.9, 18.0, 17.4, 17.0, 16.8
])

mask = ~np.isnan(temp)
spl = make_interp_spline(hours[mask], temp[mask], k=3)

hours_full = np.arange(0, 24, 1.0)
temp_full = spl(hours_full)

print("Восстановленные значения:")
for h, t in zip(hours_full, temp_full):
    print(f"{int(h):02d}:00 -> {t:.2f} C")

def f(x):
    return float(spl(x))

res_min = optimize.minimize_scalar(f, bounds=(0, 23), method="bounded")
res_max = optimize.minimize_scalar(lambda x: -f(x), bounds=(0, 23), method="bounded")

t_max, temp_max = res_max.x, -res_max.fun
t_min, temp_min = res_min.x, res_min.fun
print(f"Максимум: {temp_max:.2f} C в {t_max:.2f} ч")
print(f"Минимум:  {temp_min:.2f} C в {t_min:.2f} ч")

avg_temp = integrate.quad(f, 0, 23)[0] / 23
print(f"Средняя температура за день: {avg_temp:.2f} C")

def g(x):
    return f(x) - 22.0

crossings = []
grid = np.linspace(0, 23, 300)
for a, b in zip(grid[:-1], grid[1:]):
    if g(a) * g(b) < 0:
        root = optimize.root_scalar(g, bracket=[a, b], method="brentq")
        crossings.append(root.root)

print("Пересечения 22 C:", [f"{c:.2f} ч" for c in crossings])

plt.figure(figsize=(10, 5), dpi=120)
plt.scatter(hours[mask], temp[mask], color="black", zorder=5, label="Исходные данные")
plt.plot(hours_full, temp_full, "b-", lw=2, label="Плавная кривая")
plt.scatter([t_max], [temp_max], color="red", s=80, zorder=6, label=f"Максимум ({temp_max:.1f} C)")
plt.scatter([t_min], [temp_min], color="green", s=80, zorder=6, label=f"Минимум ({temp_min:.1f} C)")
plt.axhline(22, color="orange", ls="--", lw=1.5, label="Норма 22 C")
for c in crossings:
    plt.axvline(c, color="orange", ls=":", alpha=0.6)
plt.title("Температура в теплице за сутки")
plt.xlabel("Час суток")
plt.ylabel("Температура, C")
plt.grid(alpha=0.3)
plt.legend()
plt.tight_layout()
plt.savefig("../temperature_analysis.png")
plt.show()