import { AIClientPlayerIO, GameStateListener } from './browser.js';
export { GameStateSerializer, StandaloneMcpClient, getStandaloneMcpClient } from './browser.js';
import { Game } from '@gi-tcg/core';
import '@gi-tcg/typings';

interface ToolDefinition {
    name: string;
    description: string;
    inputSchema: Record<string, unknown>;
}

declare class MCPToolHandler {
    private game;
    private aiPlayerIO;
    private currentWho;
    private cardIndexStore;
    constructor();
    setGame(game: Game, aiPlayerIO: AIClientPlayerIO, who: 0 | 1): void;
    isReadOnlyTool(toolName: string): boolean;
    isHttpThreadSafeTool(toolName: string): boolean;
    getToolDefinitions(): ToolDefinition[];
    executeTool(toolName: string, args: Record<string, unknown>): Promise<{
        content: Array<{
            type: string;
            text: string;
        }>;
        isError?: boolean;
    }>;
    private executeGetGameState;
    private executeGetDeckInfo;
    private buildDeckInfo;
    private executeGetScreenState;
    private executeGetAvailableCommands;
    private executeGetCharacterInfo;
    private executeGetCardInfo;
    private executeListCards;
    private executeGetCardById;
    private executeResolveCard;
    private executeValidateCardMapping;
    private ensurePendingMethod;
    private validateDiceSelection;
    private validateHandCardSelection;
    private getPendingActionList;
    private isElementalTuningAction;
    private hasValidElementalTuningAction;
    private resolveElementalTuningAction;
    private checkDiceRequirement;
    private executeChooseAction;
    private executeElementalTuning;
    private executeChooseActive;
    private executeRerollDice;
    private executeSwitchHands;
    private executeSelectCard;
}

declare class MCPServer {
    private toolHandler;
    private initialized;
    private running;
    private sessionId;
    constructor();
    getToolHandler(): MCPToolHandler;
    start(): Promise<void>;
    stop(): void;
    isRunning(): boolean;
    private handleInput;
    private handleMessage;
    private handleMethodAsync;
    private sendResponse;
    private handleInitialize;
    private handleToolsList;
    private handleToolsCall;
}

/**
 * MCP Tool Handler for Standalone Game Control
 *
 * This handler connects to a running standalone game via HTTP API
 * and exposes MCP tools for AI control.
 */

declare class StandaloneMcpToolHandler {
    private client;
    private baseUrl;
    private cardIndexStore;
    constructor(baseUrl?: string);
    private ensurePendingMethod;
    private checkDiceRequirement;
    private validateDiceSelection;
    private validateCardSelection;
    /**
     * Get tool definitions for standalone game control
     */
    getToolDefinitions(): ToolDefinition[];
    /**
     * Execute a tool by name
     */
    executeTool(toolName: string, args: Record<string, unknown>): Promise<{
        content: Array<{
            type: string;
            text: string;
        }>;
        isError?: boolean;
    }>;
    private executePing;
    private executeGetStatus;
    private executeGetGameState;
    private executeGetScreenState;
    private executeGetAvailableCommands;
    private executeGetPlayerDeck;
    private resolveElementalTuningAction;
    private executeListCards;
    private executeGetCardById;
    private executeResolveCard;
    private executeValidateCardMapping;
    private executeChooseAction;
    private executeElementalTuning;
    private executeChooseActive;
    private executeRerollDice;
    private executeSwitchHands;
    private executeSelectCard;
}

declare class StandaloneMCPServer {
    private toolHandler;
    private initialized;
    private running;
    private baseUrl;
    constructor(baseUrl?: string);
    getToolHandler(): StandaloneMcpToolHandler;
    start(): Promise<void>;
    stop(): void;
    isRunning(): boolean;
    private handleInput;
    private handleMessage;
    private handleMethodAsync;
    private sendResponse;
    private handleInitialize;
    private handleToolsList;
    private handleToolsCall;
}

declare function initMCP(): MCPServer;
declare function getMCPServer(): MCPServer | null;
declare function setupGameIntegration(game: Game, who: 0 | 1): {
    aiPlayerIO: AIClientPlayerIO;
    stateListener: GameStateListener;
};
declare function startMCPServer(): Promise<void>;

export { AIClientPlayerIO, GameStateListener, MCPServer, MCPToolHandler, StandaloneMCPServer, StandaloneMcpToolHandler, getMCPServer, initMCP, setupGameIntegration, startMCPServer };
