import * as _gi_tcg_core from '@gi-tcg/core';
import { CancellablePlayerIO, Notification, RpcRequest, RpcResponse, GameState, Mutation } from '@gi-tcg/core';
import { RpcMethod } from '@gi-tcg/typings';

interface PendingRpc {
    request: RpcRequest;
    method: RpcMethod;
    resolve: (response: RpcResponse) => void;
    reject: (error: Error) => void;
}
declare class AIClientPlayerIO implements CancellablePlayerIO {
    private notifications;
    private pendingRpc;
    private rpcCancelled;
    private latestNotification;
    setDefaultResponseTimeout(_ms: number): void;
    notify(notification: Notification): void;
    rpc(request: RpcRequest): Promise<RpcResponse>;
    cancelRpc(): void;
    getNotifications(): Notification[];
    getLatestNotification(): Notification | null;
    clearNotifications(): void;
    getPendingRpc(): PendingRpc | null;
    getPendingMethod(): RpcMethod | null;
    respondToRpc(response: RpcResponse): boolean;
    hasPendingRpc(): boolean;
}

declare class GameStateListener {
    private static instance;
    private readyForCommand;
    private lastState;
    private lastMutations;
    private commandExecuted;
    private constructor();
    static getInstance(): GameStateListener;
    onPause(state: GameState, mutations: Mutation[], canResume: boolean): void;
    isWaitingForCommand(): boolean;
    getLastState(): GameState | null;
    getLastMutations(): Mutation[];
    registerCommandExecution(): void;
    hasCommandExecuted(): boolean;
    reset(): void;
}

declare class GameStateSerializer {
    private static characterShareIdMapPromise;
    private static actionCardShareIdMapPromise;
    static getCommunicationState(who: 0 | 1, state: GameState | null): Record<string, unknown>;
    static getScreenOnlyState(who: 0 | 1, state: GameState | null): Record<string, unknown>;
    private static serializeGameState;
    private static findCharacterByDefinitionId;
    private static findCharacterByEntityId;
    private static findCardByDefinitionId;
    private static findCardByEntityId;
    private static getCharacterShareIdMap;
    private static getActionCardShareIdMap;
    private static getAssetData;
    private static mapSkillDetailsFromDefinition;
    private static mapSkillDetailsFromAsset;
    private static resolveDisplayName;
    static getCharacterInfo(state: GameState, characterId: number): Promise<{
        id: number;
        definition_id: number;
        name: string | null;
        health: number;
        max_health: number;
        energy: number;
        max_energy: number;
        alive: 0 | 1;
        tags: readonly _gi_tcg_core.CharacterTag[];
        matched_by: string;
        details: {
            skills: {
                id: any;
                name: string | null;
                skill_type: any;
                hidden: any;
                cost: any;
            }[] | {
                id: any;
                name: any;
                type: any;
                raw_description: any;
                description: any;
                play_cost: any;
                hidden: any;
                target_list: any;
            }[];
            story_title: any;
            story_text: any;
        };
        source?: undefined;
        share_id?: undefined;
    } | {
        id: null;
        definition_id: number;
        name: string | null;
        health: null;
        max_health: null;
        energy: null;
        max_energy: null;
        alive: null;
        tags: readonly _gi_tcg_core.CharacterTag[];
        matched_by: string;
        source: string;
        details: {
            skills: {
                id: any;
                name: string | null;
                skill_type: any;
                hidden: any;
                cost: any;
            }[] | {
                id: any;
                name: any;
                type: any;
                raw_description: any;
                description: any;
                play_cost: any;
                hidden: any;
                target_list: any;
            }[];
            story_title: any;
            story_text: any;
        };
        share_id?: undefined;
    } | {
        id: number | null;
        definition_id: number;
        name: string | null;
        health: number | null;
        max_health: number | null;
        energy: number | null;
        max_energy: number | null;
        alive: 0 | 1 | null;
        tags: readonly _gi_tcg_core.CharacterTag[];
        matched_by: string;
        source: string;
        share_id: number;
        details: {
            skills: {
                id: any;
                name: string | null;
                skill_type: any;
                hidden: any;
                cost: any;
            }[] | {
                id: any;
                name: any;
                type: any;
                raw_description: any;
                description: any;
                play_cost: any;
                hidden: any;
                target_list: any;
            }[];
            story_title: any;
            story_text: any;
        };
    } | null>;
    static getCardInfo(state: GameState, cardId: number): Promise<{
        id: number;
        definition_id: number;
        name: string | null;
        type: _gi_tcg_core.EntityType;
        tags: readonly _gi_tcg_core.EntityTag<_gi_tcg_core.EntityType>[];
        zone: "pile" | "hand";
        matched_by: string;
        details: {
            raw_description: any;
            description: any;
            raw_playing_description: any;
            playing_description: any;
            raw_dynamic_description: any;
            dynamic_description: any;
            play_cost: any;
            target_list: any;
            related_character_id: any;
            related_character_tags: any;
            skills: {
                id: any;
                name: string | null;
                skill_type: any;
                hidden: any;
                cost: any;
            }[] | {
                id: any;
                name: any;
                type: any;
                raw_description: any;
                description: any;
                play_cost: any;
                hidden: any;
                target_list: any;
            }[];
        };
        source?: undefined;
        share_id?: undefined;
    } | {
        id: null;
        definition_id: number;
        name: string | null;
        type: _gi_tcg_core.EntityType;
        tags: readonly _gi_tcg_core.EntityTag<_gi_tcg_core.EntityType>[];
        zone: null;
        matched_by: string;
        source: string;
        details: {
            raw_description: any;
            description: any;
            raw_playing_description: any;
            playing_description: any;
            raw_dynamic_description: any;
            dynamic_description: any;
            play_cost: any;
            target_list: any;
            related_character_id: any;
            related_character_tags: any;
            skills: {
                id: any;
                name: string | null;
                skill_type: any;
                hidden: any;
                cost: any;
            }[] | {
                id: any;
                name: any;
                type: any;
                raw_description: any;
                description: any;
                play_cost: any;
                hidden: any;
                target_list: any;
            }[];
        };
        share_id?: undefined;
    } | {
        id: number | null;
        definition_id: number;
        name: string | null;
        type: _gi_tcg_core.EntityType;
        tags: readonly _gi_tcg_core.EntityTag<_gi_tcg_core.EntityType>[];
        zone: "pile" | "hand" | null;
        matched_by: string;
        source: string;
        share_id: number;
        details: {
            raw_description: any;
            description: any;
            raw_playing_description: any;
            playing_description: any;
            raw_dynamic_description: any;
            dynamic_description: any;
            play_cost: any;
            target_list: any;
            related_character_id: any;
            related_character_tags: any;
            skills: {
                id: any;
                name: string | null;
                skill_type: any;
                hidden: any;
                cost: any;
            }[] | {
                id: any;
                name: any;
                type: any;
                raw_description: any;
                description: any;
                play_cost: any;
                hidden: any;
                target_list: any;
            }[];
        };
    } | null>;
}

interface StandaloneStatus {
    hasPendingRpc: boolean;
    pendingMethod: string | null;
    pendingRequest?: unknown | null;
    gamePhase: string;
    currentPlayer: number;
}
interface StandaloneGameState {
    phase: string;
    currentTurn: number;
    roundNumber: number;
    winner: number | null;
    player: unknown;
    players: unknown[];
}
interface StandaloneDeckInfo {
    who: number;
    characters: Array<{
        definition_id: number;
        name: string | null;
    }>;
    cards: Array<{
        definition_id: number;
        name: string | null;
        count: number;
    }>;
    total_cards: number;
}
interface StandaloneRpcResponse {
    success: boolean;
    message?: string;
    error?: string;
}
declare class StandaloneMcpClient {
    private baseUrl;
    constructor(baseUrl?: string);
    /**
     * Check connection to standalone
     */
    ping(): Promise<boolean>;
    /**
     * Get current status
     */
    getStatus(): Promise<StandaloneStatus>;
    /**
     * Get full game state
     */
    getGameState(): Promise<StandaloneGameState>;
    /**
     * Get screen state (lightweight)
     */
    getScreenState(): Promise<StandaloneGameState>;
    /**
     * Get available commands for current state
     */
    getAvailableCommands(): Promise<{
        available_tools: Array<{
            tool: string;
            description: string;
        }>;
        has_pending_rpc: boolean;
    }>;
    private getDeck;
    getDeck0(): Promise<StandaloneDeckInfo>;
    getDeck1(): Promise<StandaloneDeckInfo>;
    /**
     * Send action response
     */
    chooseAction(actionIndex: number, usedDice?: number[]): Promise<StandaloneRpcResponse>;
    /**
     * Send chooseActive response
     */
    chooseActive(characterId: number): Promise<StandaloneRpcResponse>;
    /**
     * Send rerollDice response
     */
    rerollDice(diceToReroll: number[]): Promise<StandaloneRpcResponse>;
    /**
     * Send switchHands response
     */
    switchHands(removedHandIds: number[]): Promise<StandaloneRpcResponse>;
    /**
     * Send selectCard response
     */
    selectCard(selectedDefinitionId: number): Promise<StandaloneRpcResponse>;
}
declare function getStandaloneMcpClient(baseUrl?: string): StandaloneMcpClient;
declare function resetStandaloneMcpClient(): void;

export { AIClientPlayerIO, GameStateListener, GameStateSerializer, StandaloneMcpClient, getStandaloneMcpClient, resetStandaloneMcpClient };
