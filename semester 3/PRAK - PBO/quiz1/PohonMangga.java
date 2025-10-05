public class PohonMangga extends Pohon {
    protected float beratBuahFloat;
    protected int beratBuahInt;
    protected String rasaBuah;

    public PohonMangga(){
        super();
        this.beratBuahFloat = 0;
        this.beratBuahInt = 0;
        this.rasaBuah = "";
    }

    public void setBeratBuahFloat(float beratBuahFloat) {
        this.beratBuahFloat = beratBuahFloat;
    }
    public void setBeratBuahInt(int beratBuahInt) {
        this.beratBuahInt = beratBuahInt;
    }
    public void setRasaBuah(String rasaBuah) {
        this.rasaBuah = rasaBuah;
    }

    public float getBeratBuahFloat() {
        return beratBuahFloat;
    }
    public int getBeratBuahInt() {
        return beratBuahInt;
    }
    public String getRasaBuah() {
        return rasaBuah;
    }

    public String tinggiBerat(int beratBuahint, int tinggi){
        return "Berat buah jika dibagi dengan tinggi pohon = " + beratBuahInt/tinggi;
    }

    public String tinggiBerat(float beratBuahFloat, int tinggi){
        return "Berat buah jika dibagi dengan tinggi pohon = " + beratBuahFloat/tinggi;
    }

    @Override
    public String describe() {
        return super.describe() + "Pohon mangga ini memiliki buah dengan berat " + beratBuahFloat + " kg atau " + beratBuahInt + " gram dengan rasa buah yang " + rasaBuah + "\n";
    }
}