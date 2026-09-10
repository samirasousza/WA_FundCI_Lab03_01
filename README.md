# Web Academy — Lab 03 | Exercício 01: Testes Automatizados, Cobertura e Codecov

Configuração de ambiente de testes unitários com Jest em TypeScript, execução em matriz de versões do Node.js e envio do relatório de cobertura para o Codecov via GitHub Actions.

## 🎯 Objetivos
* Configurar TypeScript e Jest com suporte a transpilação via `ts-jest`.
* Gerar relatórios de cobertura de código (*code coverage*) nativos do Jest.
* Implementar **Matrix Strategy** no GitHub Actions para validar o código em múltiplas versões do Node.js (`16.x` e `18.x`).
* Integrar o GitHub Actions com o **Codecov** utilizando GitHub Secrets (`CODECOV_TOKEN`) para monitoramento contínuo de cobertura.

---

## 📄 Workflow Final (`.github/workflows/teste.yml`)

```yaml
name: Test Pipe

on: push

jobs:
  build:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [16.x, 18.x]

    steps:
      - name: Checkout repository
        uses: actions/checkout@v3

      - name: Set up Node.js ${{ matrix.node-version }}
        uses: actions/setup-node@v3
        with:
          node-version: ${{ matrix.node-version }}

      - name: Install dependencies
        run: npm install

      - name: Run the tests
        run: npm test -- --coverage

      - name: Upload coverage reports to Codecov
        uses: codecov/codecov-action@v5
        env:
          CODECOV_TOKEN: ${{ secrets.CODECOV_TOKEN }}
