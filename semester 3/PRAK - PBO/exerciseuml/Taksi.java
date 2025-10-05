package exerciseuml;

public class Taksi extends Mobil {
    protected int tarifAwal,tarifPerKM;

    public Taksi(){
        super();
        this.tarifAwal = 0;
        this.tarifPerKM= 0;
    }

    public void setTarifAwal(int tarifAwal){
        this.tarifAwal = tarifAwal;
    }

    public void setTarifPerKM(int tarifPerKM){
        this.tarifPerKM = tarifPerKM;
    }

    public int getTarifAwal(){
        return this.tarifAwal;
    }

    public int getTarifPerKM(){
        return this.tarifPerKM;
    }
}
