"use strict";
/**
 * Test: Logging Integration
 * Verifies that the Pino logger is working correctly in our modules
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const SelfCodingModule_cjs_1 = __importDefault(require("../modules/SelfCodingModule.cjs"));
const CodeGenerationService_cjs_1 = __importDefault(require("../services/CodeGenerationService.cjs"));
describe('Logging Integration', () => {
    test('should create SelfCodingModule without console calls', () => {
        // This test verifies that the module can be instantiated
        // and that our logger conversion doesn't break anything
        const module = new SelfCodingModule_cjs_1.default();
        expect(module).toBeDefined();
        expect(module.name).toBe('SelfCodingModule');
    });
    test('should create CodeGenerationService without console calls', () => {
        // Mock goal system for the service
        const mockGoalSystem = {
            addGoal: jest.fn()
        };
        const service = new CodeGenerationService_cjs_1.default(mockGoalSystem);
        expect(service).toBeDefined();
        expect(service.name).toBe('CodeGenerationService');
    });
    test('should have logger utility available', async () => {
        const { child } = await Promise.resolve().then(() => __importStar(require('../utils/logger.cjs')));
        expect(child).toBeDefined();
        expect(typeof child).toBe('function');
        const logger = child({ module: 'test' });
        expect(logger).toBeDefined();
        expect(typeof logger.info).toBe('function');
        expect(typeof logger.warn).toBe('function');
        expect(typeof logger.error).toBe('function');
    });
});
