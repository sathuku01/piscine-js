const dnaToRnaMap = new Map([
    ['G', 'C'],
    ['C', 'G'],
    ['T', 'A'],
    ['A', 'U']
]);

const rnaToDnaMap = new Map(
    Array.from(dnaToRnaMap.entries()).map(([dna, rna]) => [rna, dna])
);

function DNAtoRNA(dnaStrand) {
    return dnaStrand
        .toUpperCase()
        .split('')
        .map(char => dnaToRnaMap.get(char) || char)
        .join('');
}

function RNAtoDNA(rnaStrand) {
    return rnaStrand
        .toUpperCase()
        .split('')
        .map(char => rnaToDnaMap.get(char) || char)
        .join('');
}