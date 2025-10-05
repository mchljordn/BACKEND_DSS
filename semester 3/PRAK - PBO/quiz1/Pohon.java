public class Pohon {
    protected int tinggi, umur;
    protected String jenis;
    
    public Pohon(){
        this.tinggi = 0;
        this.umur = 0;
        this.jenis = "";    
    }

    public void setJenis(String jenis) {
        this.jenis = jenis;
    }
    public void setTinggi(int tinggi) {
        this.tinggi = tinggi;
    }
    public void setUmur(int umur) {
        this.umur = umur;
    }

    public String getJenis() {
        return jenis;
    }
    public int getTinggi() {
        return tinggi;
    }
    public int getUmur() {
        return umur;
    }

    public float rataTumbuh(int tinggi, int umur){
        float rataTumbuhPohon = tinggi/umur;        
        return rataTumbuhPohon;
    }
    
    public String describe() {
        return "Pohon dengan jenis " + jenis + " memiliki tinggi " + tinggi + " saat berumur " + umur + " tahun.\n";
    }
}

