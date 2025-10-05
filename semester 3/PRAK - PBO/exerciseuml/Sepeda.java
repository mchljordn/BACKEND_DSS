package exerciseuml;

public class Sepeda extends Kendaraan{
    protected int jmlSadel;
    protected int jmlGir;
    
    public Sepeda(){
        super();
        this.jmlSadel = 1;
        this.jmlGir = 2;
    }

    public void setJmlSadel(int jmlSadel){
        this.jmlSadel = jmlSadel;
    }

    public void setJmlGir(int jmlGir){
        this.jmlGir = jmlGir;
    }

    public int getJmlSadel(){
        return this.jmlSadel;
    }

    public int getJmlGir(){
        return this.jmlGir;
    }
}
