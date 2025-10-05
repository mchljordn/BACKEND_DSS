package exerciseuml;

public class Test {
    public static void main(String[] args) {
       Truk truk1 = new Truk();
       truk1.setJmlRoda(4);
       truk1.setWarna("kuning");
       truk1.setBahanBakar("solar");
       truk1.setKapasitasMesin(1500);
       truk1.setMuatanMaks(1000);

       System.out.println("truk1");
       System.out.println("jmlRoda : " + truk1.getJmlRoda());
       System.out.println("warna : " + truk1.getWarna());
       System.out.println("bahanBakar : " + truk1.getBahanBakar());
       System.out.println("kapasitasMesin : " + truk1.getKapasitasMesin());
       System.out.println("muatanMaks : " + truk1.getMuatanMaks());
    }
}
