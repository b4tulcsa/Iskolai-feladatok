using System.Collections;

int osszead(int a, int b)
{
    return a + b;
}

Console.WriteLine(osszead(2, 5));


double sectomin(double perc)
{
    return perc / 60.0;
}
Console.WriteLine(sectomin(72));

void Hello(string nev , int kor)
{
    Console.WriteLine($"Hello {nev} te {kor} éves vagy");
}

Hello("Futyu", 66);