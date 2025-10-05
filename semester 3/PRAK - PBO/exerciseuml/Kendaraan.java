package exerciseuml;

public class Kendaraan{
    protected int jmlRoda;
    protected String warna;

    public Kendaraan(){
        this.jmlRoda = 0;
        this.warna = "";
    }

    public void setJmlRoda(int jmlRoda){
        this.jmlRoda = jmlRoda;
    }

    public void setWarna(String warna){
        this.warna = warna;
    }

    public int getJmlRoda(){
        return this.jmlRoda;
    }

    public String getWarna(){
        return this.warna;
    }
}