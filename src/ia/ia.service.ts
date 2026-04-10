import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class IaService {

  private apiKey = process.env.OPENAI_API_KEY;

  async gerarRelatorio(peso: number, altura: number, imc: number, classificacao: string): Promise<string> {

    const prompt = `
Aja como nutricionista profissional.

Dados:
Peso: ${peso}
Altura: ${altura}
IMC: ${imc}
Classificação: ${classificacao}

Crie:
- Diagnóstico
- Plano alimentar
- Custo médio
`;

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4.1-mini',
        messages: [{ role: 'user', content: prompt }]
      },
      {
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content;
  }
}