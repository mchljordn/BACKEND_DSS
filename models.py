from pydantic import BaseModel
from typing import List

class Kriteria(BaseModel):
    nama: str
    bobot: float
    is_benefit: bool  
    
class Alternatif(BaseModel):
    nama: str
    nilai: List[float]

class DSSRequest(BaseModel):
    kriteria: List[Kriteria]
    alternatif: List[Alternatif]

class DSSResponse(BaseModel):
    ranking: List[str]
    scores: List[float]