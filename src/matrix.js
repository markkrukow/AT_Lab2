class Mtrx {
    constructor(data) {

        if (!Array.isArray(data) || !Array.isArray(data[0])) {
            this.data = undefined;
            return;
        }

        this.data = data;
        this.rows = data.length;
        this.cols = data[0].length;
    }


    get(r, c) {
        if (
            r < 0 || c < 0 ||
            r >= this.rows || c >= this.cols
        ) {
            throw new Error("Index out of range");
        }
        return this.data[r][c];
    }

    add(m) {
        if (this.rows !== m.rows || this.cols !== m.cols) {
            throw new Error("Matrix sizes are not equal");
        }

        const result = [];
        for (let i = 0; i < this.rows; i++) {
            result[i] = [];
            for (let j = 0; j < this.cols; j++) {
                result[i][j] = this.data[i][j] + m.data[i][j];
            }
        }
        return new Mtrx(result);
    }

    mul(m) {
        if (this.cols !== m.rows) {
            throw new Error("Matrix dimensions do not match for multiplication");
        }

        const result = Array.from({ length: this.rows },
            () => Array(m.cols).fill(0)
        );

        for (let i = 0; i < this.rows; i++) {
            for (let j = 0; j < m.cols; j++) {
                for (let k = 0; k < this.cols; k++) {
                    result[i][j] += this.data[i][k] * m.data[k][j];
                }
            }
        }
        return new Mtrx(result);
    }

    T() {
        const transposed = Array.from({ length: this.cols },
            (_, i) => Array.from({ length: this.rows }, (_, j) => this.data[j][i])
        );
        return new Mtrx(transposed);
    }

    toString() {
        return JSON.stringify(this.data);
    }
}

module.exports = Mtrx;