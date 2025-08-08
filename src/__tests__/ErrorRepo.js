import {ErrorRepository} from '../classes/ErrorRepo.js'

describe('ErrorRepo', () => {
    let errorRepo;

    beforeEach(() => {
        errorRepo = new ErrorRepository();
    });

    test('add error', () => {
        expect(errorRepo.addError(404, 'Not Found')).toBe(true)
        errorRepo.addError(500, 'Internal Server Error');
    });

    test('translate error', () => {
        expect(errorRepo.translate(404)).toBe('Unknown error');
        errorRepo.addError(404, 'Not Found')
        expect(errorRepo.translate(404)).toBe('Not Found');
    });
});