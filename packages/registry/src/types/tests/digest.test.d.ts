import type { Mock } from 'vitest';

import type { Digest_Challenge, Digest_FetchFunction } from '../digest.d.ts';
import type { Shared_RemoteDigest } from '../shared.d.ts';

/**
 * Digest - Fetch Remote Digest - Aborts Stalled Registry Requests After The Deadline.
 *
 * @since 1.3.6
 */
export type Tests_Digest_FetchRemoteDigest_AbortsStalledRegistryRequestsAfterTheDeadline_FetchFunction = Mock<Digest_FetchFunction>;

export type Tests_Digest_FetchRemoteDigest_AbortsStalledRegistryRequestsAfterTheDeadline_Signal = AbortSignal | null | undefined;

/**
 * Digest - Fetch Remote Digest - Answers Bearer Challenges.
 *
 * @since 0.0.1
 */
export type Tests_Digest_FetchRemoteDigest_AnswersBearerChallenges_FetchFunction = Mock<Digest_FetchFunction>;

export type Tests_Digest_FetchRemoteDigest_AnswersBearerChallenges_Digest = Shared_RemoteDigest;

/**
 * Digest - Fetch Remote Digest - Forwards Saved Credentials To Trusted Token Realms.
 *
 * @since 1.3.6
 */
export type Tests_Digest_FetchRemoteDigest_ForwardsSavedCredentialsToTrustedTokenRealms_FetchFunction = Mock<Digest_FetchFunction>;

export type Tests_Digest_FetchRemoteDigest_ForwardsSavedCredentialsToTrustedTokenRealms_Digest = Shared_RemoteDigest;

export type Tests_Digest_FetchRemoteDigest_ForwardsSavedCredentialsToTrustedTokenRealms_SameHostDigest = Shared_RemoteDigest;

/**
 * Digest - Fetch Remote Digest - Refuses Untrusted Non Https Or Local Token Realms.
 *
 * @since 1.3.6
 */
export type Tests_Digest_FetchRemoteDigest_RefusesUntrustedNonHttpsOrLocalTokenRealms_FetchFunction = Mock<Digest_FetchFunction>;

/**
 * Digest - Fetch Remote Digest - Reports Missing And Refused Images.
 *
 * @since 1.0.0
 */
export type Tests_Digest_FetchRemoteDigest_ReportsMissingAndRefusedImages_FetchFunction = Mock<Digest_FetchFunction>;

export type Tests_Digest_FetchRemoteDigest_ReportsMissingAndRefusedImages_Missing = Shared_RemoteDigest;

export type Tests_Digest_FetchRemoteDigest_ReportsMissingAndRefusedImages_Unknown = Shared_RemoteDigest;

export type Tests_Digest_FetchRemoteDigest_ReportsMissingAndRefusedImages_PrivateImage = Shared_RemoteDigest;

/**
 * Digest - Parse Challenge - Reads Quoted Parameters.
 *
 * @since 0.0.1
 */
export type Tests_Digest_ParseChallenge_ReadsQuotedParameters_Challenge = Digest_Challenge;
