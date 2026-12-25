import type { Database } from 'better-sqlite3';
import type { MockInstance } from 'vitest';

import type { Runner as State } from '../../../lib/state.js';
import type {
  Lib_State_Runner_ClaimInstallation_Returns,
  Lib_State_Runner_CreateNotificationTarget_Returns,
  Lib_State_Runner_CreateRegistry_Returns,
  Lib_State_Runner_CreateSession_Returns,
  Lib_State_Runner_CreateSignInChallenge_Returns,
  Lib_State_Runner_CreateToken_Returns,
  Lib_State_Runner_EnableTotp_Returns,
  Lib_State_Runner_GetAdministrator_Returns,
  Lib_State_Runner_GetPasskey_Returns,
  Lib_State_Runner_PrepareSetupClaim_Returns,
} from '../../lib/state.d.ts';
import type { Shared_RuntimeSettings } from '../../shared.d.ts';

/**
 * Tests - Lib - State - Account File Import - Ignores Account Json Once An Account Exists.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_AccountFileImport_IgnoresAccountJsonOnceAnAccountExists_State = State;

export type Tests_Lib_State_AccountFileImport_IgnoresAccountJsonOnceAnAccountExists_AccountPath = string;

export type Tests_Lib_State_AccountFileImport_IgnoresAccountJsonOnceAnAccountExists_PasswordHash = string;

export type Tests_Lib_State_AccountFileImport_IgnoresAccountJsonOnceAnAccountExists_Reopened = State;

/**
 * Tests - Lib - State - Account File Import - Leaves A Damaged Account Json In Place.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_AccountFileImport_LeavesADamagedAccountJsonInPlace_AccountPath = string;

export type Tests_Lib_State_AccountFileImport_LeavesADamagedAccountJsonInPlace_Stderr = MockInstance<typeof process.stderr.write>;

export type Tests_Lib_State_AccountFileImport_LeavesADamagedAccountJsonInPlace_State = State;

/**
 * Tests - Lib - State - Account File Import - Moves A Valid Account Json Into The Database Once.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_AccountFileImport_MovesAValidAccountJsonIntoTheDatabaseOnce_AccountPath = string;

export type Tests_Lib_State_AccountFileImport_MovesAValidAccountJsonIntoTheDatabaseOnce_PasswordHash = string;

export type Tests_Lib_State_AccountFileImport_MovesAValidAccountJsonIntoTheDatabaseOnce_Stdout = MockInstance<typeof process.stdout.write>;

export type Tests_Lib_State_AccountFileImport_MovesAValidAccountJsonIntoTheDatabaseOnce_State = State;

export type Tests_Lib_State_AccountFileImport_MovesAValidAccountJsonIntoTheDatabaseOnce_Reopened = State;

/**
 * Tests - Lib - State - Create Claimed State.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_CreateClaimedState_Now = () => number;

export type Tests_Lib_State_CreateClaimedState_Returns = Promise<State>;

export type Tests_Lib_State_CreateClaimedState_State = State;

export type Tests_Lib_State_CreateClaimedState_SetupClaim = Lib_State_Runner_PrepareSetupClaim_Returns;

/**
 * Tests - Lib - State - Data Directory.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_DataDirectory = string | undefined;

/**
 * Tests - Lib - State - First Run Setup - Claims The Installation Once With The Printed Setup Code.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_FirstRunSetup_ClaimsTheInstallationOnceWithThePrintedSetupCode_State = State;

export type Tests_Lib_State_FirstRunSetup_ClaimsTheInstallationOnceWithThePrintedSetupCode_SetupClaim = Lib_State_Runner_PrepareSetupClaim_Returns;

export type Tests_Lib_State_FirstRunSetup_ClaimsTheInstallationOnceWithThePrintedSetupCode_Result = Awaited<Lib_State_Runner_ClaimInstallation_Returns>;

/**
 * Tests - Lib - State - First Run Setup - Keeps The Notice Until It Is Dismissed.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_FirstRunSetup_KeepsTheNoticeUntilItIsDismissed_State = State;

export type Tests_Lib_State_FirstRunSetup_KeepsTheNoticeUntilItIsDismissed_Administrator = Lib_State_Runner_GetAdministrator_Returns;

export type Tests_Lib_State_FirstRunSetup_KeepsTheNoticeUntilItIsDismissed_Stderr = MockInstance<typeof process.stderr.write>;

export type Tests_Lib_State_FirstRunSetup_KeepsTheNoticeUntilItIsDismissed_Reopened = State;

/**
 * Tests - Lib - State - First Run Setup - Makes A New Key And Turns Off The Authenticator When The Key File Is Missing.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_FirstRunSetup_MakesANewKeyAndTurnsOffTheAuthenticatorWhenTheKeyFileIsMissing_State = State;

export type Tests_Lib_State_FirstRunSetup_MakesANewKeyAndTurnsOffTheAuthenticatorWhenTheKeyFileIsMissing_Administrator = Lib_State_Runner_GetAdministrator_Returns;

export type Tests_Lib_State_FirstRunSetup_MakesANewKeyAndTurnsOffTheAuthenticatorWhenTheKeyFileIsMissing_KeyPath = string;

export type Tests_Lib_State_FirstRunSetup_MakesANewKeyAndTurnsOffTheAuthenticatorWhenTheKeyFileIsMissing_OldKey = string;

export type Tests_Lib_State_FirstRunSetup_MakesANewKeyAndTurnsOffTheAuthenticatorWhenTheKeyFileIsMissing_Stderr = MockInstance<typeof process.stderr.write>;

export type Tests_Lib_State_FirstRunSetup_MakesANewKeyAndTurnsOffTheAuthenticatorWhenTheKeyFileIsMissing_Reopened = State;

export type Tests_Lib_State_FirstRunSetup_MakesANewKeyAndTurnsOffTheAuthenticatorWhenTheKeyFileIsMissing_Restarted = State;

/**
 * Tests - Lib - State - First Run Setup - Makes A New Key Quietly When Nothing Used The Old One.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_FirstRunSetup_MakesANewKeyQuietlyWhenNothingUsedTheOldOne_State = State;

export type Tests_Lib_State_FirstRunSetup_MakesANewKeyQuietlyWhenNothingUsedTheOldOne_Administrator = Lib_State_Runner_GetAdministrator_Returns;

export type Tests_Lib_State_FirstRunSetup_MakesANewKeyQuietlyWhenNothingUsedTheOldOne_KeyPath = string;

export type Tests_Lib_State_FirstRunSetup_MakesANewKeyQuietlyWhenNothingUsedTheOldOne_Stderr = MockInstance<typeof process.stderr.write>;

export type Tests_Lib_State_FirstRunSetup_MakesANewKeyQuietlyWhenNothingUsedTheOldOne_Reopened = State;

/**
 * Tests - Lib - State - First Run Setup - Refuses A Setup Code That Expired Or Was Replaced.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_FirstRunSetup_RefusesASetupCodeThatExpiredOrWasReplaced_Clock_Value = number;

export type Tests_Lib_State_FirstRunSetup_RefusesASetupCodeThatExpiredOrWasReplaced_Clock = {
  value: Tests_Lib_State_FirstRunSetup_RefusesASetupCodeThatExpiredOrWasReplaced_Clock_Value;
};

export type Tests_Lib_State_FirstRunSetup_RefusesASetupCodeThatExpiredOrWasReplaced_State = State;

export type Tests_Lib_State_FirstRunSetup_RefusesASetupCodeThatExpiredOrWasReplaced_First = Lib_State_Runner_PrepareSetupClaim_Returns;

export type Tests_Lib_State_FirstRunSetup_RefusesASetupCodeThatExpiredOrWasReplaced_Second = Lib_State_Runner_PrepareSetupClaim_Returns;

/**
 * Tests - Lib - State - First Run Setup - Starts Without An Account And Keeps A Generated Key Beside The Data.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_FirstRunSetup_StartsWithoutAnAccountAndKeepsAGeneratedKeyBesideTheData_State = State;

export type Tests_Lib_State_FirstRunSetup_StartsWithoutAnAccountAndKeepsAGeneratedKeyBesideTheData_KeyPath = string;

export type Tests_Lib_State_FirstRunSetup_StartsWithoutAnAccountAndKeepsAGeneratedKeyBesideTheData_KeyMode = string;

export type Tests_Lib_State_FirstRunSetup_StartsWithoutAnAccountAndKeepsAGeneratedKeyBesideTheData_DatabaseMode = string;

export type Tests_Lib_State_FirstRunSetup_StartsWithoutAnAccountAndKeepsAGeneratedKeyBesideTheData_Administrator = Lib_State_Runner_GetAdministrator_Returns;

export type Tests_Lib_State_FirstRunSetup_StartsWithoutAnAccountAndKeepsAGeneratedKeyBesideTheData_Secret = string;

export type Tests_Lib_State_FirstRunSetup_StartsWithoutAnAccountAndKeepsAGeneratedKeyBesideTheData_Reopened = State;

/**
 * Tests - Lib - State - First Run Setup - Stops On A Key File From Another Database Or A Damaged One.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_FirstRunSetup_StopsOnAKeyFileFromAnotherDatabaseOrADamagedOne_State = State;

export type Tests_Lib_State_FirstRunSetup_StopsOnAKeyFileFromAnotherDatabaseOrADamagedOne_Administrator = Lib_State_Runner_GetAdministrator_Returns;

export type Tests_Lib_State_FirstRunSetup_StopsOnAKeyFileFromAnotherDatabaseOrADamagedOne_KeyPath = string;

/**
 * Tests - Lib - State - First-run Setup - Takes Notification Secrets With A Lost Key.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_FirstRunSetup_TakesNotificationSecretsWithALostKeyAndKeepsTheDestination_State = State;

export type Tests_Lib_State_FirstRunSetup_TakesNotificationSecretsWithALostKeyAndKeepsTheDestination_Administrator = Lib_State_Runner_GetAdministrator_Returns;

export type Tests_Lib_State_FirstRunSetup_TakesNotificationSecretsWithALostKeyAndKeepsTheDestination_KeyPath = string;

export type Tests_Lib_State_FirstRunSetup_TakesNotificationSecretsWithALostKeyAndKeepsTheDestination_Chat = Lib_State_Runner_CreateNotificationTarget_Returns;

export type Tests_Lib_State_FirstRunSetup_TakesNotificationSecretsWithALostKeyAndKeepsTheDestination_Phone = Lib_State_Runner_CreateNotificationTarget_Returns;

export type Tests_Lib_State_FirstRunSetup_TakesNotificationSecretsWithALostKeyAndKeepsTheDestination_Stderr = MockInstance<typeof process.stderr.write>;

export type Tests_Lib_State_FirstRunSetup_TakesNotificationSecretsWithALostKeyAndKeepsTheDestination_Reopened = State;

/**
 * Tests - Lib - State - First-run Setup - Takes Registry Passwords With A Lost Key And Keeps The Sign Ins.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_FirstRunSetup_TakesRegistryPasswordsWithALostKeyAndKeepsTheSignIns_State = State;

export type Tests_Lib_State_FirstRunSetup_TakesRegistryPasswordsWithALostKeyAndKeepsTheSignIns_Administrator = Lib_State_Runner_GetAdministrator_Returns;

export type Tests_Lib_State_FirstRunSetup_TakesRegistryPasswordsWithALostKeyAndKeepsTheSignIns_KeyPath = string;

export type Tests_Lib_State_FirstRunSetup_TakesRegistryPasswordsWithALostKeyAndKeepsTheSignIns_Ghcr = Lib_State_Runner_CreateRegistry_Returns;

export type Tests_Lib_State_FirstRunSetup_TakesRegistryPasswordsWithALostKeyAndKeepsTheSignIns_DockerHub = Lib_State_Runner_CreateRegistry_Returns;

export type Tests_Lib_State_FirstRunSetup_TakesRegistryPasswordsWithALostKeyAndKeepsTheSignIns_Example = Lib_State_Runner_CreateRegistry_Returns;

export type Tests_Lib_State_FirstRunSetup_TakesRegistryPasswordsWithALostKeyAndKeepsTheSignIns_Stderr = MockInstance<typeof process.stderr.write>;

export type Tests_Lib_State_FirstRunSetup_TakesRegistryPasswordsWithALostKeyAndKeepsTheSignIns_Reopened = State;

/**
 * Tests - Lib - State - Get Data Directory.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_GetDataDirectory_Returns = string;

/**
 * Tests - Lib - State - Notification Destinations.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_NotificationDestinations_SealsSecretsAndKeepsThemThroughAnEditThatLeavesThemBlank_State = State;

export type Tests_Lib_State_NotificationDestinations_SealsSecretsAndKeepsThemThroughAnEditThatLeavesThemBlank_Created = Lib_State_Runner_CreateNotificationTarget_Returns;

/**
 * Tests - Lib - State - Registry Sign-ins - Keeps Earlier Notices When An Older Database Gains Sign Ins.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_RegistrySignIns_KeepsEarlierNoticesWhenAnOlderDatabaseGainsSignIns_State = State;

export type Tests_Lib_State_RegistrySignIns_KeepsEarlierNoticesWhenAnOlderDatabaseGainsSignIns_Administrator = Lib_State_Runner_GetAdministrator_Returns;

export type Tests_Lib_State_RegistrySignIns_KeepsEarlierNoticesWhenAnOlderDatabaseGainsSignIns_Database = Database;

export type Tests_Lib_State_RegistrySignIns_KeepsEarlierNoticesWhenAnOlderDatabaseGainsSignIns_Reopened = State;

/**
 * Tests - Lib - State - Registry Sign-ins - Seals Passwords And Finds Every Docker Hub Name.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_RegistrySignIns_SealsPasswordsAndFindsEveryDockerHubName_State = State;

export type Tests_Lib_State_RegistrySignIns_SealsPasswordsAndFindsEveryDockerHubName_DockerHub = Lib_State_Runner_CreateRegistry_Returns;

export type Tests_Lib_State_RegistrySignIns_SealsPasswordsAndFindsEveryDockerHubName_Ghcr = Lib_State_Runner_CreateRegistry_Returns;

/**
 * Tests - Lib - State - Rejected Images - Remembers Rolled Back Images.
 *
 * @since 1.0.3
 */
export type Tests_Lib_State_RejectedImages_RemembersRolledBackImages_State = State;

export type Tests_Lib_State_RejectedImages_RemembersRolledBackImages_Reopened = State;

/**
 * Tests - Lib - State - Runtime Settings - Keeps Debug Logging Across Restarts.
 *
 * @since 1.1.0
 */
export type Tests_Lib_State_RuntimeSettings_KeepsDebugLoggingAcrossRestarts_State = State;

export type Tests_Lib_State_RuntimeSettings_KeepsDebugLoggingAcrossRestarts_Reopened = State;

/**
 * Tests - Lib - State - Runtime Settings - Keeps The Backup Volumes Chosen For Each Container By Name Across Restarts.
 *
 * @since 1.3.0
 */
export type Tests_Lib_State_RuntimeSettings_KeepsTheBackupVolumesChosenForEachContainerByNameAcrossRestarts_State = State;

export type Tests_Lib_State_RuntimeSettings_KeepsTheBackupVolumesChosenForEachContainerByNameAcrossRestarts_Reopened = State;

/**
 * Tests - Lib - State - Runtime Settings - Seeds And Persists Runtime Settings.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_RuntimeSettings_SeedsAndPersistsRuntimeSettings_State = State;

export type Tests_Lib_State_RuntimeSettings_SeedsAndPersistsRuntimeSettings_Settings = Shared_RuntimeSettings;

export type Tests_Lib_State_RuntimeSettings_SeedsAndPersistsRuntimeSettings_Reopened = State;

/**
 * Tests - Lib - State - Sign In State - Discards A Second Factor Challenge After Five Wrong Codes.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_SignInState_DiscardsASecondFactorChallengeAfterFiveWrongCodes_State = State;

export type Tests_Lib_State_SignInState_DiscardsASecondFactorChallengeAfterFiveWrongCodes_Administrator = Lib_State_Runner_GetAdministrator_Returns;

export type Tests_Lib_State_SignInState_DiscardsASecondFactorChallengeAfterFiveWrongCodes_Challenge = Lib_State_Runner_CreateSignInChallenge_Returns;

/**
 * Tests - Lib - State - Sign In State - Keeps Browser Sessions Across Restarts Until They Are Signed Out.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_SignInState_KeepsBrowserSessionsAcrossRestartsUntilTheyAreSignedOut_State = State;

export type Tests_Lib_State_SignInState_KeepsBrowserSessionsAcrossRestartsUntilTheyAreSignedOut_Administrator = Lib_State_Runner_GetAdministrator_Returns;

export type Tests_Lib_State_SignInState_KeepsBrowserSessionsAcrossRestartsUntilTheyAreSignedOut_FirstSession = Lib_State_Runner_CreateSession_Returns;

export type Tests_Lib_State_SignInState_KeepsBrowserSessionsAcrossRestartsUntilTheyAreSignedOut_SecondSession = Lib_State_Runner_CreateSession_Returns;

export type Tests_Lib_State_SignInState_KeepsBrowserSessionsAcrossRestartsUntilTheyAreSignedOut_Reopened = State;

/**
 * Tests - Lib - State - Sign In State - Records When And From Where A Session Was Last Seen.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_SignInState_RecordsWhenAndFromWhereASessionWasLastSeen_Clock_Value = number;

export type Tests_Lib_State_SignInState_RecordsWhenAndFromWhereASessionWasLastSeen_Clock = {
  value: Tests_Lib_State_SignInState_RecordsWhenAndFromWhereASessionWasLastSeen_Clock_Value;
};

export type Tests_Lib_State_SignInState_RecordsWhenAndFromWhereASessionWasLastSeen_State = State;

export type Tests_Lib_State_SignInState_RecordsWhenAndFromWhereASessionWasLastSeen_Administrator = Lib_State_Runner_GetAdministrator_Returns;

export type Tests_Lib_State_SignInState_RecordsWhenAndFromWhereASessionWasLastSeen_Session = Lib_State_Runner_CreateSession_Returns;

export type Tests_Lib_State_SignInState_RecordsWhenAndFromWhereASessionWasLastSeen_Database = Database;

export type Tests_Lib_State_SignInState_RecordsWhenAndFromWhereASessionWasLastSeen_SessionRow = unknown;

/**
 * Tests - Lib - State - Sign In State - Stores Passkeys With Their Hostname And Uses Each Ceremony Once.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_SignInState_StoresPasskeysWithTheirHostnameAndUsesEachCeremonyOnce_State = State;

export type Tests_Lib_State_SignInState_StoresPasskeysWithTheirHostnameAndUsesEachCeremonyOnce_Administrator = Lib_State_Runner_GetAdministrator_Returns;

export type Tests_Lib_State_SignInState_StoresPasskeysWithTheirHostnameAndUsesEachCeremonyOnce_CeremonyId = string;

/**
 * Tests - Lib - State - Sign In State - Turns The Authenticator On With Single Use Recovery Codes And Rejects Replay.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_SignInState_TurnsTheAuthenticatorOnWithSingleUseRecoveryCodesAndRejectsReplay_State = State;

export type Tests_Lib_State_SignInState_TurnsTheAuthenticatorOnWithSingleUseRecoveryCodesAndRejectsReplay_Administrator = Lib_State_Runner_GetAdministrator_Returns;

export type Tests_Lib_State_SignInState_TurnsTheAuthenticatorOnWithSingleUseRecoveryCodesAndRejectsReplay_Secret = string;

export type Tests_Lib_State_SignInState_TurnsTheAuthenticatorOnWithSingleUseRecoveryCodesAndRejectsReplay_RecoveryCodes = Lib_State_Runner_EnableTotp_Returns;

/**
 * Tests - Lib - State - SQLite Storage - Keeps WAL Mode, Binary Passkey Keys, Foreign Keys, And Clean Close.
 *
 * @since 1.3.3
 */
export type Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_State = State;

export type Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_Administrator = Lib_State_Runner_GetAdministrator_Returns;

export type Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_PublicKey = Uint8Array<ArrayBuffer>;

export type Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_CreatedToken = Lib_State_Runner_CreateToken_Returns;

export type Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_Database = Database;

export type Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_JournalMode = unknown;

export type Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_PasskeyRow_PublicKey = Buffer;

export type Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_PasskeyRow_ValueType = string;

export type Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_PasskeyRow = {
  publicKey: Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_PasskeyRow_PublicKey;
  valueType: Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_PasskeyRow_ValueType;
} | undefined;

export type Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_ScopeCountRow_Count = number;

export type Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_ScopeCountRow = {
  count: Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_ScopeCountRow_Count;
} | undefined;

export type Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_Reopened = State;

export type Tests_Lib_State_SqliteStorage_KeepsWalModeBinaryPasskeyKeysForeignKeysAndCleanClose_Passkey = Lib_State_Runner_GetPasskey_Returns;

/**
 * Tests - Lib - State - Token State - Applies Token Lifecycle Changes Immediately And Records Last Use.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_TokenState_AppliesTokenLifecycleChangesImmediatelyAndRecordsLastUse_State = State;

export type Tests_Lib_State_TokenState_AppliesTokenLifecycleChangesImmediatelyAndRecordsLastUse_CreatedToken = Lib_State_Runner_CreateToken_Returns;

export type Tests_Lib_State_TokenState_AppliesTokenLifecycleChangesImmediatelyAndRecordsLastUse_TokenId = string;

export type Tests_Lib_State_TokenState_AppliesTokenLifecycleChangesImmediatelyAndRecordsLastUse_OtherToken = Lib_State_Runner_CreateToken_Returns;

export type Tests_Lib_State_TokenState_AppliesTokenLifecycleChangesImmediatelyAndRecordsLastUse_Database = Database;

/**
 * Tests - Lib - State - Token State - Reports The Scopes Of A Live Token Only.
 *
 * @since 1.0.0
 */
export type Tests_Lib_State_TokenState_ReportsTheScopesOfALiveTokenOnly_Clock_Value = number;

export type Tests_Lib_State_TokenState_ReportsTheScopesOfALiveTokenOnly_Clock = {
  value: Tests_Lib_State_TokenState_ReportsTheScopesOfALiveTokenOnly_Clock_Value;
};

export type Tests_Lib_State_TokenState_ReportsTheScopesOfALiveTokenOnly_State = State;

export type Tests_Lib_State_TokenState_ReportsTheScopesOfALiveTokenOnly_CreatedToken = Lib_State_Runner_CreateToken_Returns;
