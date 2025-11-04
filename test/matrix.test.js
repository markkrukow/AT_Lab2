const { expect } = require('chai');
const Mtrx = require('../src/matrix');

describe('Mtrx — тести операцій над матрицями', () => {

    describe('Створення матриць', () => {
        it('повинна створюватись матриця з правильними розмірами', () => {
            const m = new Mtrx([[1, 2], [3, 4]]);
            expect(m.rows).to.equal(2);
            expect(m.cols).to.equal(2);
        });

        it('повинно повертати правильні значення елементів', () => {
            const m = new Mtrx([[10, 20], [30, 40]]);
            expect(m.get(0, 1)).to.equal(20);
            expect(m.get(1, 0)).to.equal(30);
        });

        it('повинно повертати undefined для некоректного вводу', () => {
            const m = new Mtrx([1, 2, 3]);
            expect(m.data).to.be.undefined;
        });
    });

    describe('Додавання матриць', () => {
        it('повинно правильно додавати дві матриці', () => {
            const a = new Mtrx([[1, 2], [3, 4]]);
            const b = new Mtrx([[5, 6], [7, 8]]);
            const c = a.add(b);
            expect(c.get(0, 0)).to.equal(6);
            expect(c.get(1, 1)).to.equal(12);
        });

        it('повинно кидати помилку при різних розмірах матриць', () => {
            const a = new Mtrx([[1, 2]]);
            const b = new Mtrx([[1, 2], [3, 4]]);
            expect(() => a.add(b)).to.throw();
        });
    });

    describe('Множення матриць', () => {
        it('повинно правильно множити матриці', () => {
            const a = new Mtrx([[1, 2], [3, 4]]);
            const b = new Mtrx([[2, 0], [1, 2]]);
            const c = a.mul(b);

            expect(c.get(0, 0)).to.equal(4);
            expect(c.get(0, 1)).to.equal(4);
            expect(c.get(1, 0)).to.equal(10);
            expect(c.get(1, 1)).to.equal(8);
        });

        it('повинно кидати помилку при несумісних розмірах', () => {
            const a = new Mtrx([[1, 2]]);
            const b = new Mtrx([[1, 2]]);
            expect(() => a.mul(b)).to.throw();
        });
    });

    describe('Транспонування', () => {
        it('повинно транспонувати матрицю', () => {
            const a = new Mtrx([[1, 2, 3], [4, 5, 6]]);
            const t = a.T();

            expect(t.rows).to.equal(3);
            expect(t.cols).to.equal(2);
            expect(t.get(0, 1)).to.equal(4);
            expect(t.get(2, 0)).to.equal(3);
        });
    });

    describe('Порівняння матриць', () => {
        it('повинно визначати рівність матриць', () => {
            const a = new Mtrx([[1, 2], [3, 4]]);
            const b = new Mtrx([[1, 2], [3, 4]]);
            expect(JSON.stringify(a.data)).to.equal(JSON.stringify(b.data));
        });

        it('повинно визначати нерівність матриць', () => {
            const a = new Mtrx([[1, 2], [3, 4]]);
            const b = new Mtrx([[1, 2], [3, 5]]);

            expect(a.toString()).to.not.equal(b.toString());
        });
    });

    describe('Обробка індексів', () => {
        it('повинно кидати помилку при виході за межі матриці', () => {
            const a = new Mtrx([[1, 2], [3, 4]]);
            expect(() => a.get(5, 5)).to.throw();
        });
    });
});