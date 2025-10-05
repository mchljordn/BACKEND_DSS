package exerciseuml;

public class Truk extends Mobil{
    protected int muatanMaks;
    
    public Truk(){
        super();
        this.muatanMaks = 1000;
    }

    public void setMuatanMaks(int muatanMaks){
        this.muatanMaks = muatanMaks;
    }

    public int getMuatanMaks(){
        return this.muatanMaks;
    }
}
