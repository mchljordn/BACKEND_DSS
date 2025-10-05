from typing import List, Dict
from models import Kriteria, Alternatif
import math
import math

def saw(kriteria: List[Kriteria], alternatif: List[Alternatif]) -> List[Dict]:
    hasil = []

    # Normalisasi dan perhitungan skor
    for alt in alternatif:
        total = 0
        for i, k in enumerate(kriteria):
            nilai_alt = alt.nilai[i]
            semua_nilai = [a.nilai[i] for a in alternatif]

            if k.is_benefit:
                normal = nilai_alt / max(semua_nilai)
            else:
                normal = min(semua_nilai) / nilai_alt

            total += normal * k.bobot

        hasil.append({"nama": alt.nama, "skor": total})

    # Ranking dari terbesar ke kecil
    hasil = sorted(hasil, key=lambda x: x["skor"], reverse=True)
    return hasil

# Placeholder untuk metode lain
def wp(kriteria: List[Kriteria], alternatif: List[Alternatif]) -> List[Dict]:
    hasil = []
    # Hitung bobot ternormalisasi
    total_bobot = sum([k.bobot for k in kriteria])
    w = [k.bobot / total_bobot for k in kriteria]

    # Hitung vektor S untuk setiap alternatif
    for alt in alternatif:
        S = 1
        for i, k in enumerate(kriteria):
            nilai = alt.nilai[i]
            if k.is_benefit:
                S *= pow(nilai, w[i])
            else:
                S *= pow(nilai, -w[i])
        hasil.append({"nama": alt.nama, "S": S})

    # Hitung vektor V (normalisasi S)
    total_S = sum([h["S"] for h in hasil])
    for h in hasil:
        h["skor"] = h["S"] / total_S

    # Urutkan berdasarkan skor
    hasil = sorted(hasil, key=lambda x: x["skor"], reverse=True)
    # Hapus S dari hasil akhir
    for h in hasil:
        del h["S"]
    return hasil

def ahp(kriteria: List[Kriteria], alternatif: List[Alternatif]) -> List[Dict]:
    # Placeholder sederhana, AHP biasanya butuh matriks perbandingan berpasangan
    # Di sini hanya mengalikan nilai dengan bobot
    hasil = []
    for alt in alternatif:
        skor = sum([alt.nilai[i] * kriteria[i].bobot for i in range(len(kriteria))])
        hasil.append({"nama": alt.nama, "skor": skor})
    hasil = sorted(hasil, key=lambda x: x["skor"], reverse=True)
    return hasil

def topsis(kriteria: List[Kriteria], alternatif: List[Alternatif]) -> List[Dict]:
    n = len(kriteria)
    m = len(alternatif)
    # Normalisasi matriks keputusan
    norm = []
    for i in range(n):
        denom = math.sqrt(sum([alt.nilai[i] ** 2 for alt in alternatif]))
        norm.append([alt.nilai[i] / denom for alt in alternatif])

    # Kalikan dengan bobot
    weighted = []
    for j in range(m):
        weighted.append([norm[i][j] * kriteria[i].bobot for i in range(n)])

    # Tentukan solusi ideal positif dan negatif
    ideal_pos = []
    ideal_neg = []
    for i, k in enumerate(kriteria):
        col = [weighted[j][i] for j in range(m)]
        if k.is_benefit:
            ideal_pos.append(max(col))
            ideal_neg.append(min(col))
        else:
            ideal_pos.append(min(col))
            ideal_neg.append(max(col))

    # Hitung jarak ke solusi ideal
    hasil = []
    for j, alt in enumerate(alternatif):
        d_pos = math.sqrt(sum([(weighted[j][i] - ideal_pos[i]) ** 2 for i in range(n)]))
        d_neg = math.sqrt(sum([(weighted[j][i] - ideal_neg[i]) ** 2 for i in range(n)]))
        skor = d_neg / (d_pos + d_neg) if (d_pos + d_neg) != 0 else 0
        hasil.append({"nama": alt.nama, "skor": skor})

    hasil = sorted(hasil, key=lambda x: x["skor"], reverse=True)
    return hasil