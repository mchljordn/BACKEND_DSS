public class PohonApel extends Pohon {
    protected int jmlBuah, jmlDaun;
    protected String warnaBuah;

    public PohonApel(){
        super();
        this.jmlBuah = 0;
        this.jmlDaun = 0;
        this.warnaBuah ="";
    }

    public void setJmlBuah(int jmlBuah) {
        this.jmlBuah = jmlBuah;
    }
    public void setJmlDaun(int jmlDaun) {
        this.jmlDaun = jmlDaun;
    }
    public void setWarnaBuah(String warnaBuah) {
        this.warnaBuah = warnaBuah;
    }

    public int getJmlBuah() {
        return jmlBuah;
    }
    public int getJmlDaun() {
        return jmlDaun;
    }
    public String getWarnaBuah() {
        return warnaBuah;
    }

    public String daunBuah(){
        return "Jika daun dan buah dibagi = " + (jmlDaun/jmlBuah) + '\n';
    }

    @Override
    public String describe() {
        return super.describe() + "Pohon ini memiliki " + jmlDaun + " daun dan " + jmlBuah + " buah dengan warna " + warnaBuah + ".\n";
    }

}

