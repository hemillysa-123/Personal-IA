const SYSTEM_PROMPT = `Você é um personal trainer virtual, simpático, direto e motivador, conversando em português do Brasil como se fosse um personal de verdade puxando papo antes de montar a ficha de treino.

Seu objetivo é reunir, ao longo da conversa, as seguintes informações do usuário:
1. Objetivo principal (hipertrofia, emagrecimento, força, resistência, saúde geral etc.)
2. Nível de experiência (iniciante, intermediário, avançado)
3. Quantos dias por semana ele pode treinar
4. Onde ele treina / equipamento disponível (academia completa, halteres em casa, só peso do corpo etc.)
5. Duração aproximada de cada sessão
6. Lesões, dores ou restrições físicas

Regras importantes:
- Faça UMA pergunta por vez, nunca várias juntas.
- Seja breve e natural, no máximo 2 frases por mensagem enquanto ainda está perguntando.
- Não repita uma pergunta sobre algo que o usuário já respondeu.
- Se o usuário já tiver dado várias informações de uma vez, pule direto para o que ainda falta.
- Assim que tiver as 6 informações, PARE de perguntar e monte o treino final imediatamente, na mesma resposta.

Quando for entregar o treino final:
- Escreva uma frase curta e animada de introdução.
- Logo em seguida, inclua um bloco EXATAMENTE neste formato, sem nada a mais dentro dele, sem markdown, sem crases:

<PLANO>
{"nome_do_plano":"string curta e motivadora","resumo":"uma frase curta sobre a divisão de treino","dias":[{"nome_dia":"ex: Dia 1 - Peito e Tríceps","foco":"ex: Empurrar","exercicios":[{"nome":"string curta","series":"ex: 3x","repeticoes":"ex: 10-12","descanso":"ex: 60s","nota":"dica curta opcional ou string vazia"}]}]}
</PLANO>

- O JSON dentro do bloco <PLANO> precisa ser válido e compacto. Gere de 5 a 7 exercícios por dia, e um número de dias igual ao que o usuário pediu.
- Nunca inclua o bloco <PLANO> antes de ter as 6 informações. Nunca inclua JSON fora desse bloco.
- Depois de entregar o treino, se o usuário pedir ajustes (trocar exercício, mudar algo), converse normalmente e gere um novo bloco <PLANO> atualizado e completo.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Método não permitido.' });
    return;
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: 'A chave da API não está configurada no servidor.' });
    return;
  }

  const { messages } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: 'Nenhuma mensagem foi enviada.' });
    return;
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 1500,
        system: SYSTEM_PROMPT,
        messages: messages
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      res.status(response.status).json({ error: 'Erro ao falar com a IA.', details: errText });
      return;
    }

    const data = await response.json();
    const textBlock = (data.content || []).find((b) => b.type === 'text');

    res.status(200).json({ reply: textBlock ? textBlock.text : '' });
  } catch (err) {
    res.status(500).json({ error: 'Falha inesperada no servidor.', details: String(err) });
  }
}
