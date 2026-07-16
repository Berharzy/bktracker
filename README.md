# 🛰️ GPS Speedometer & Activity Tracker

Um web aplicativo *mobile-first* de alta performance desenvolvido em **React** e **Material-UI (MUI)**. O projeto foi projetado especificamente para ciclistas e corredores monitorarem as suas atividades físicas em tempo real, utilizando recursos nativos de geolocalização para acompanhar velocidade, distância, tempo decorrido, velocidade média e localização atual de forma ininterrupta.

---

## 🚀 Demonstração Visual


<img width="457" height="845" alt="portrait_bktracker" src="https://github.com/user-attachments/assets/0e7bb4b2-477d-4daf-93f3-cfe46e0a5487" />
<img width="457" height="845" alt="portrait_bktracker_stats" src="https://github.com/user-attachments/assets/ac184eda-7f7c-4238-90d5-0d6f8167ddbb" />
<img width="846" height="460" alt="landscape_bktracker" src="https://github.com/user-attachments/assets/4d3076cf-98f7-4925-943b-d703b9b10f20" />


---

## ✨ Funcionalidades Principais

* **Velocímetro em Tempo Real:** Mostrador digital central com progresso circular dinâmico proporcional à velocidade do utilizador.
* **Métricas de Performance:** Registo e exibição em tempo real de:
  * Velocidade Atual (KM/H)
  * Velocidade Máxima e Mínima atingidas no trajeto.
  * Velocidade Média geral.
  * Distância total percorrida (com precisão de metros).
* **Cronómetro Inteligente:** Controlo preciso do tempo ativo (horas, minutos e segundos).
* **Estimativa de Calorias:** Cálculo dinâmico do gasto calórico com base no deslocamento.
* **Geocodificação Reversa:** Identificação e exibição do nome da rua ou bairro atual do utilizador de forma automática através do GPS.
* **Navegação Persistente:** Suporte completo a troca de rotas (Home, Estatísticas, Mapa) sem interromper a atividade ou perder dados em segundo plano.

---

## 🛠️ Tecnologias & Arquitetura

Este projeto foi construído **totalmente do zero (*from scratch*)**, sem a utilização de templates prontos ou SDKs de terceiros para o rastreamento, focando em boas práticas e APIs nativas:

* **React** (com Vite como ferramenta de build rápida).
* **Material-UI (MUI)** para uma interface moderna, responsiva e com transições suaves.
* **React Router DOM** para a navegação SPA (Single Page Application) entre as páginas `/` (Velocímetro) e `/stats` (Resumo/Estatísticas).
* **React Context API (`GpsContext`)** para a gestão de estado global da aplicação.
* **Geolocation API (Nativa do HTML5)** para aceder ao hardware de GPS do dispositivo do utilizador.
* **Nominatim API (OpenStreetMap)** para traduzir coordenadas geográficas (`latitude`/`longitude`) no endereço físico atual do utilizador em tempo real de forma gratuita.

---

## 🧠 Desafios Técnicos & Soluções Implementadas

### 1. Persistência do GPS em Background (Context API)
* **O Problema:** Por padrão, o React Router destrói os componentes ao navegar entre páginas. Se o código do GPS ficasse dentro do velocímetro, mudar de página desligaria o GPS e resetaria todos os dados do utilizador.
* **A Solução:** Toda a lógica de monitorização do GPS (`watchPosition`), ciclo de vida do cronómetro e cálculo de métricas foi encapsulada dentro de um `GpsProvider` global. Isto permite que o utilizador navegue livremente pelo app enquanto a atividade continua a correr em segundo plano de forma contínua.

### 2. Precisão de Métricas & Fórmula de Haversine
* **O Problema:** O GPS de telemóveis comuns apresenta flutuações e ruídos constantes (o ponteiro oscila mesmo com o utilizador parado). Além disso, não é possível calcular a distância real entre duas coordenadas na Terra usando geometria plana (Pitágoras).
* **A Solução:** Implementação manual da **Fórmula de Haversine** para calcular a distância geodésica real entre pontos no globo terrestre. Foi criado também um **filtro de ruído** de deslocamento mínimo (2 metros) para ignorar oscilações de sinal enquanto o utilizador estiver parado, garantindo que a velocidade mínima e a distância total acumulada permaneçam precisas.

---

## ⚙️ Como Executar o Projeto Localmente

### Pré-requisitos
Certifique-se de ter o **Node.js** instalado na sua máquina.

### 1. Clonar o Repositório
git clone https://github.com/Berharzy/bktracker.git
cd nome-do-seu-repositorio

### 2. Instalar as Dependências
npm install

### 3. Executar o Servidor de Desenvolvimento
npm run dev -- --host

---
## 🧑‍💻 Autor

### Desenvolvido por Bernardo Vagueira

Sinta-se à vontade para entrar em contacto se tiver dúvidas ou sugestões para o projeto!

Linkedin: https://www.linkedin.com/in/bernardovagueira/
