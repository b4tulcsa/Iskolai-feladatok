using System;

public class Szemely
{
    private string nev;
    private int eletkor;

    public string Nev
    {
        get { return nev; }
        set { nev = value; }
    }

    public int Eletkor
    {
        get { return eletkor; }
        set { eletkor = value; }
    }

    public Szemely(string nev, int eletkor)
    {
        this.nev = nev;
        this.eletkor = eletkor;
    }

    public Szemely() : this("Ismeretlen", 18)
    {
    }
}