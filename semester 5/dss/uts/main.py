from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from models import DSSRequest
import dss
import os

app = FastAPI(
    title="DSS Calculator API",
    description="API untuk menghitung ranking alternatif dengan SAW, WP, AHP, TOPSIS",
    version="1.0.0"
)

# ✅ Izinkan CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files for templates
template_dir = os.path.join(os.path.dirname(__file__), "template")
if os.path.exists(template_dir):
    app.mount("/template", StaticFiles(directory=template_dir), name="template")

@app.get("/")
def home():
    return {"message": "DSS API berjalan 🚀"}

@app.get("/example")
def get_example_data():
    
    return {
        "kriteria": [
            {"nama": "Harga", "bobot": 0.3, "is_benefit": False},
            {"nama": "Kualitas", "bobot": 0.4, "is_benefit": True},
            {"nama": "Garansi", "bobot": 0.3, "is_benefit": True}
        ],
        "alternatif": [
            {"nama": "Produk A", "nilai": [100000, 8.5, 24]},
            {"nama": "Produk B", "nilai": [150000, 9.0, 12]},
            {"nama": "Produk C", "nilai": [120000, 7.5, 18]}
        ],
        "penjelasan": {
            "is_benefit": "True = semakin besar semakin baik (benefit), False = semakin kecil semakin baik (cost)",
            "bobot": "Total bobot semua kriteria harus = 1.0",
            "nilai": "Jumlah nilai setiap alternatif harus sama dengan jumlah kriteria"
        }
    }

def validate_data(data: DSSRequest):
    """Validasi konsistensi data"""
    if not data.kriteria or not data.alternatif:
        raise HTTPException(status_code=400, detail="Kriteria dan alternatif tidak boleh kosong")
    
    # Cek konsistensi jumlah nilai dengan jumlah kriteria
    num_kriteria = len(data.kriteria)
    for alt in data.alternatif:
        if len(alt.nilai) != num_kriteria:
            raise HTTPException(
                status_code=400, 
                detail=f"Alternatif '{alt.nama}' memiliki {len(alt.nilai)} nilai, seharusnya {num_kriteria} sesuai jumlah kriteria"
            )
    
    # Cek total bobot
    total_bobot = sum(k.bobot for k in data.kriteria)
    if abs(total_bobot - 1.0) > 0.01:  # Toleransi 0.01
        raise HTTPException(
            status_code=400, 
            detail=f"Total bobot kriteria = {total_bobot:.3f}, seharusnya mendekati 1.0"
        )

@app.post("/hitung/saw")
def hitung_saw(data: DSSRequest):
    try:
        validate_data(data)
        hasil = dss.saw(data.kriteria, data.alternatif)
        return {"method": "SAW", "hasil": hasil}
    except Exception as e:
        if isinstance(e, HTTPException):
            raise e
        raise HTTPException(status_code=500, detail=f"Error dalam perhitungan SAW: {str(e)}")

@app.post("/hitung/wp")
def hitung_wp(data: DSSRequest):
    try:
        validate_data(data)
        hasil = dss.wp(data.kriteria, data.alternatif)
        return {"method": "WP", "hasil": hasil}
    except Exception as e:
        if isinstance(e, HTTPException):
            raise e
        raise HTTPException(status_code=500, detail=f"Error dalam perhitungan WP: {str(e)}")

@app.post("/hitung/ahp")
def hitung_ahp(data: DSSRequest):
    try:
        validate_data(data)
        hasil = dss.ahp(data.kriteria, data.alternatif)
        return {"method": "AHP", "hasil": hasil}
    except Exception as e:
        if isinstance(e, HTTPException):
            raise e
        raise HTTPException(status_code=500, detail=f"Error dalam perhitungan AHP: {str(e)}")

@app.post("/hitung/topsis")
def hitung_topsis(data: DSSRequest):
    try:
        validate_data(data)
        hasil = dss.topsis(data.kriteria, data.alternatif)
        return {"method": "TOPSIS", "hasil": hasil}
    except Exception as e:
        if isinstance(e, HTTPException):
            raise e
        raise HTTPException(status_code=500, detail=f"Error dalam perhitungan TOPSIS: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
