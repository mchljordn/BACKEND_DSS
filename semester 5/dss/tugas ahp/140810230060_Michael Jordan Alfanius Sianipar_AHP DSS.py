import numpy as np
import pandas as pd

# Set numpy untuk menampilkan 6 digit desimal
np.set_printoptions(suppress=True, precision=6)

def read_csv_matriks(file_path, skip_comments=True):
    with open(file_path, 'r') as file:
        lines = file.readlines()
    
    data_lines = []
    for line in lines:
        line = line.strip()
        if line:
            data_lines.append(line)
    
    # Parsing data menjadi matriks
    matriks_data = []
    for line in data_lines:
        row = [float(x.strip()) for x in line.split(',')]
        matriks_data.append(row)
    
    return np.array(matriks_data)

def read_alternative_matrices_from_csv(file_path, num_criteria, matriks_size):
    with open(file_path, 'r') as file:
        lines = file.readlines()
        
    data_lines = []
    for line in lines:
        line = line.strip()
        if line:
            data_lines.append(line)
        
    # Parsing matriks alternatif
    matrices = []
    for k in range(num_criteria):
        start_idx = k * matriks_size
        end_idx = start_idx + matriks_size
        
        matriks_data = []
        for i in range(start_idx, end_idx):
            if i < len(data_lines):
                row = [float(x.strip()) for x in data_lines[i].split(',')]
                matriks_data.append(row)
        
        if len(matriks_data) == matriks_size:
            matrices.append(matriks_data)
    
    return matrices

def normalize_matriks(matriks):
    matriks = np.array(matriks, dtype=float)
    n = matriks.shape[0]
    normalized_matriks = np.zeros((n, n))
    
    # For setiap kolom j pada matriks
    for j in range(n):
        # Hitung sum_j = jumlah elemen kolom j
        sum_j = np.sum(matriks[:, j])
        # For setiap elemen a_ij pada kolom j
        for i in range(n):
            # norm_ij = a_ij / sum_j
            normalized_matriks[i, j] = matriks[i, j] / sum_j
    
    return normalized_matriks

def calculate_weights(normalized_matriks):
    weights = np.mean(normalized_matriks, axis=1)
    return weights

def calculate_consistency(matriks, weights):
    matriks = np.array(matriks, dtype=float)
    n = matriks.shape[0]
    
    weighted_sum = np.dot(matriks, weights)
    lambda_max = np.mean(weighted_sum / weights)
    
    # Hitung CI (Consistency Index)
    ci = (lambda_max - n) / (n - 1) if n > 1 else 0
    
    # Hitung CR (Consistency Ratio)
    ri = 1.12 # Random Index untuk n=5
    cr = ci / ri if ri != 0 else 0
    
    return lambda_max, ci, cr

def process_criteria_matriks(criteria_matriks):
    print("=== LANGKAH 1: BOBOT KRITERIA ===")
    print("Matriks perbandingan antar kriteria:")
    print(np.array(criteria_matriks))
    
    # Normalisasi matriks
    normalized_matriks = normalize_matriks(criteria_matriks)
    print("\nMatriks ternormalisasi:")
    print(normalized_matriks)
    
    # Hitung bobot kriteria
    criteria_weights = calculate_weights(normalized_matriks)
    print("\nBobot kriteria:")
    for i, weight in enumerate(criteria_weights):
        print(f"K{i+1}: {weight:.6f}")
    
    # Uji konsistensi
    lambda_max, ci, cr = calculate_consistency(criteria_matriks, criteria_weights)
    print(f"\nλmax: {lambda_max:.6f}")
    print(f"CI: {ci:.6f}")
    print(f"CR: {cr:.6f}")
    
    if cr > 0.1:
        print("Matriks tidak konsisten, revisi perbandingan")
        return None, False
    else:
        print("Matriks konsisten")
        return criteria_weights, True

def process_alternative_matrices(alternative_matrices, criteria_weights):
    print("\n=== LANGKAH 2: BOBOT ALTERNATIF ===")
    
    num_alternatives = len(alternative_matrices[0])
    num_criteria = len(alternative_matrices)
    alternative_weights = np.zeros((num_criteria, num_alternatives))
    
    # For setiap kriteria k
    for k in range(num_criteria):
        print(f"\nKriteria K{k+1}:")
        matriks = alternative_matrices[k]
        print("Matriks perbandingan alternatif:")
        print(np.array(matriks))
        
        # Normalisasi matriks alternatif
        normalized_matriks = normalize_matriks(matriks)
        print("Matriks ternormalisasi:")
        print(normalized_matriks)
        
        # Hitung bobot alternatif pada kriteria k
        weights = calculate_weights(normalized_matriks)
        alternative_weights[k] = weights
        
        print("Bobot alternatif:")
        for i, weight in enumerate(weights):
            print(f"A{i+1}: {weight:.6f}")
    
    return alternative_weights

def display_summary_tables(criteria_weights, alternative_weights):
    """Menampilkan ringkasan tabel bobot kriteria dan alternatif"""
    
    print("\n" + "="*50)
    print("RINGKASAN BOBOT")
    print("="*50)
    
    # Tabel bobot antar kriteria
    print("\nBobot antar kriteria:")
    print("Kriteria\tBobot")
    print("-" * 27)
    for i, weight in enumerate(criteria_weights):
        print(f"K{i+1}\t\t{weight:.6f}")
    
    # Tabel bobot alternatif
    print("\nBobot alternatif untuk setiap kriteria:")
    print("Alternatif\tC01\t\tC02\t\tC03\t\tC04\t\tC05")
    print("-" * 90)
    
    num_alternatives = alternative_weights.shape[1]
    for i in range(num_alternatives):
        row = f"A{i+1:02d}\t\t"
        for k in range(len(criteria_weights)):
            row += f"{alternative_weights[k][i]:.6f}\t"
        print(row)

def calculate_final_scores(criteria_weights, alternative_weights):

    print("\n=== LANGKAH 3: SINTESIS ===")
    
    # For setiap alternatif i: skor[i] = Σ (bobot_kriteria[k] × bobot_alternatif[k][i])
    final_scores = np.dot(criteria_weights, alternative_weights)
    
    print("Perhitungan skor akhir:")
    for i, score in enumerate(final_scores):
        calculation = " + ".join([f"{criteria_weights[k]:.6f}×{alternative_weights[k][i]:.6f}" 
                                for k in range(len(criteria_weights))])
        print(f"A{i+1}: {calculation} = {score:.6f}")
    
    return final_scores

def display_results(final_scores):
    ranked = np.argsort(final_scores)[::-1]
    
    print("Ranking Alternatif:")
    for rank, idx in enumerate(ranked, 1):
        print(f"{rank}. A{idx+1}: {final_scores[idx]:.6f}")

    best_alternative = np.argmax(final_scores)
    print(f"\nAlternatif terbaik: A{best_alternative+1} dengan skor {final_scores[best_alternative]:.6f}")
    
    return ranked, best_alternative

def demo_with_csv():
    criteria_matriks_file = "matriksPerbandinganAntarKriteria.csv"
    criteria_matriks = read_csv_matriks(criteria_matriks_file)
    
    print("Kriteria: [C01, C02, C03, C04, C05]")
    print("Alternatif: [A01, A02, A03]")
    
    # Proses matriks kriteria
    criteria_weights, is_consistent = process_criteria_matriks(criteria_matriks)
    
    if not is_consistent:
        return
    
    alternative_matrices_file = "matriksPerbandinganAntarAlternatif.csv"
    alternative_matrices = read_alternative_matrices_from_csv(alternative_matrices_file, 5, 3)
    alternative_weights = process_alternative_matrices(alternative_matrices, criteria_weights)
    
    # Tampilkan ringkasan tabel sebelum langkah 3
    display_summary_tables(criteria_weights, alternative_weights)
    
    final_scores = calculate_final_scores(criteria_weights, alternative_weights)
    
    display_results(final_scores)

def main():
    demo_with_csv()
    
    return

if __name__ == "__main__":
    main()
