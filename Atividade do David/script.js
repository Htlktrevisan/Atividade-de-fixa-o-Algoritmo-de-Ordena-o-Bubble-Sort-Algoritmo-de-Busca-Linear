function bubbleSort(array) {
  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      if (array[j] > array[j + 1]) {
        let tmp = array[j];
        array[j] = array[j + 1];
        array[j + 1] = tmp;
      }
    }
  }
}

function buscaLinear(array, alvo) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === alvo) return i;
  }
  return -1;
}

function ordenarPesquisarIndice(array, alvo) {
  bubbleSort(array);
  return buscaLinear(array, alvo);
}
console.log("1:", ordenarPesquisarIndice([8, 3, 5, 1, 4], 4));
// esperado -> 2


function obterValoresNoIntervalo(array, inferior, superior) {
  bubbleSort(array);
  let resultado = [];
  let k = 0;
  for (let num = inferior; num <= superior; num++) {
    if (buscaLinear(array, num) !== -1) {
      resultado[k] = num;
      k++;
    }
  }
  return resultado;
}
console.log("2:", obterValoresNoIntervalo([10, 3, 7, 1, 5], 2, 6));
// esperado -> [3, 5]


function OrdenarEncontrarTodosOsIndices(array, alvo) {
  bubbleSort(array);
  let indices = [];
  let k = 0;
  for (let i = 0; i < array.length; i++) {
    if (array[i] === alvo) {
      indices[k] = i;
      k++;
    }
  }
  return indices;
}
console.log("3:", OrdenarEncontrarTodosOsIndices([2, 4, 2, 5, 2], 2));
// esperado -> [0, 1, 2]


function OrdenarEncontrarUltimoIndice(array, alvo) {
  bubbleSort(array);
  let ultimo = -1;
  for (let i = 0; i < array.length; i++) {
    if (array[i] === alvo) ultimo = i;
  }
  return ultimo;
}
console.log("4:", OrdenarEncontrarUltimoIndice([3, 1, 4, 2, 4, 5], 4));
// esperado -> 4


function ordenarUnicoPesquisaIndice(array, alvo) {
  bubbleSort(array);
  let unico = [];
  let k = 0;
  for (let i = 0; i < array.length; i++) {
    let existe = false;
    for (let j = 0; j < k; j++) {
      if (array[i] === unico[j]) {
        existe = true;
        break;
      }
    }
    if (!existe) {
      unico[k] = array[i];
      k++;
    }
  }
  return buscaLinear(unico, alvo);
}
console.log("5:", ordenarUnicoPesquisaIndice([2, 5, 2, 3, 5, 1], 5));
// esperado -> 3