# Academia em Foco
Página sobre musculação com uma calculadora de volume de treino.

## Como executar
Abra o arquivo index.html no navegador.

## Estrutura
- index.html: conteúdo da página
- css/style.css: aparência
- js/script.js: validação e cálculo
- img/: imagens

## Regras de validação
- Todos os campos são obrigatórios
- Séries: número inteiro de 1 a 10
- Repetições: número inteiro de 1 a 50
- Carga: de 1 a 500 kg

## Testes
| Entrada (séries, repetições, carga) | Esperado | Obtido |
|---|---|---|
| tudo vazio | Pede para preencher Séries | Preencha o campo Séries |
| -1, 10, 20 | Recusa o valor | Séries: use um valor de 1 a 10 |
| 3, 2.5, 20 | Pede número inteiro | Séries e repetições devem ser números inteiros |
| 3, 10, 20 | Volume de 600 kg | Volume total: 600 kg |

## Origem das imagens
academia.jpg: foto de Andres Ayrton, Pexels, Licença Pexels.
https://www.pexels.com/photo/metal-dumbbell-rack-in-gym-6550849/

## Uso de IA
Usei o Claude (IA) para o passo a passo, o código inicial de HTML, CSS e JavaScript e o texto base deste README.
