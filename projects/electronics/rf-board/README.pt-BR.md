# Placa de radiofrequência para nanossensores

[← Projetos](../../../README.pt-BR.md) · [English](README.md) · **Português** · Eletrônica e instrumentação

**Universidade Técnica de Munique (TUM) · Nano & Quantum Sensors**<br>
**Trabalho de conclusão de curso em Engenharia Elétrica · Nota 1,7 no sistema alemão**

Desenvolvi uma placa que permite selecionar eletronicamente qual conjunto de sensores medir sem desconectar o chip da bancada. A questão central era saber se o sinal manteria a qualidade necessária ao passar pelo circuito de seleção.

![Placa montada para os ensaios com sensores nanomecânicos.](../../../assets/07.jpg)

*Placa montada para os ensaios com sensores nanomecânicos.*

## O problema no laboratório

Cada chip reunia **nove harpas de 14 sensores**, um total de 126 estruturas suspensas chamadas *nanostrings*. O movimento dessas estruturas em resposta a estímulos físicos pode ser medido por meio de sinais elétricos. Antes do projeto, o operador precisava trocar as conexões manualmente a cada mudança de harpa.

![Detalhe de um conjunto de nanossensores sob ampliação.](../../../assets/09.jpg)

*Detalhe de um conjunto de nanossensores sob ampliação.*

## Do modelo ao protótipo

Modelei a resposta dos sensores, das cavidades de micro-ondas e dos misturadores de sinal em MATLAB e LTspice. Antes da montagem, usei as simulações para comparar o comportamento do circuito de leitura na configuração manual original e no novo projeto.

![Modelo em LTspice do circuito de leitura original, com conexões manuais.](../../../assets/06.jpg)

*Modelo em LTspice do circuito de leitura original, com conexões manuais.*

![Montagem experimental em matriz de contatos durante a prototipagem.](../../../assets/05.jpg)

*Montagem experimental em matriz de contatos durante a prototipagem.*

Projetei no KiCad uma placa de circuito impresso com trilhas de impedância controlada de **50 Ω**. Integrei um **multiplexador 16:1 controlado por Arduino** para selecionar uma das nove harpas sem alterar as conexões físicas do chip.

![Disposição dos componentes e traçado das trilhas da placa.](../../../assets/10.jpg)

*Disposição dos componentes e traçado das trilhas da placa.*

## Validação em bancada

Soldei os protótipos e usei um osciloscópio e um analisador vetorial de redes (VNA) para avaliar a resposta do circuito e as perdas introduzidas pelo multiplexador.

![Conexões do chip vistas ao microscópio.](../../../assets/08.jpg)

*Conexões do chip vistas ao microscópio.*

**Resultado** — A comutação eletrônica preservou a qualidade do sinal nas condições testadas. O laboratório passou a alternar entre as harpas sem refazer as conexões, reduzindo o tempo de preparação entre medições. A placa foi validada como plataforma para novos experimentos.

[Consultar o trabalho de conclusão de curso](https://drive.google.com/file/d/1_IEgLdh6F11zE1eqU1Qf7cRKvhmHRAco/view?usp=sharing)

---

[← Projetos](../../../README.pt-BR.md) · [Competências e idiomas](../../../skills/README.pt-BR.md)
