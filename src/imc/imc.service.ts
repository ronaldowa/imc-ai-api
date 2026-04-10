import { Injectable } from '@nestjs/common';

@Injectable()
export class ImcService {

  calcularIMC(peso: number, altura: number): number {
    return peso / (altura * altura);
  }

  classificar(imc: number): string {
    if (imc < 18.5) return 'Abaixo do peso';
    if (imc < 25) return 'Peso normal';
    if (imc < 30) return 'Sobrepeso';
    if (imc < 35) return 'Obesidade I';
    if (imc < 40) return 'Obesidade II';
    return 'Obesidade III';
  }
}