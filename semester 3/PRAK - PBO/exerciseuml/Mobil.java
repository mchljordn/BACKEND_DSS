package exerciseuml;

public class Mobil extends Kendaraan {
    protected String bahanBakar;
    protected int kapasitasMesin;

    public Mobil(){
        super();
        this.bahanBakar = "bensin";
        this.kapasitasMesin = 1300;
    }
     
    public void setKapasitasMesin(int kapasitasMesin){
        this.kapasitasMesin = kapasitasMesin;
    }

    public void setBahanBakar(String bahanBakar){
        this.bahanBakar = bahanBakar;
    }

    public int getKapasitasMesin(){
        return this.kapasitasMesin;
    }

    public String getBahanBakar(){
        return this.bahanBakar;
    }
}