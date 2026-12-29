import { Component } from 'svelte';

/** Route config */
export type RouteConfig = {

	/**
	 * Pathname
	 *
	 * Shouldn't include base url, should start with `/`, should be URL-encoded, supports [URL Pattern API](https://developer.mozilla.org/en-US/docs/Web/API/URL_Pattern_API) patterns
	 */
	pathname: string

} & (

	{

		/** Dynamic import to a component */
		component: () => Promise<{ default: Component<any, {}> }>,

		/** Shouldn't be set when `component` is set */
		redirect?: never

	} | {

		/**
		 * Url to redirect to
		 *
		 * Shouldn't include base url, should start with `/`, should be URL-encoded
		 */
		redirect: string,

		/** Shouldn't be set when `redirect` is set */
		component?: never

	}

);

/** Initialize router */
export const init: (

	/** Array of route configs */
	routeConfigs: RouteConfig[],

	/** Options */
	options?: {

		/**
		 * Base url of the app
		 *
		 * Defaults to `''`, should be URL-encoded
		 */
		baseUrl?: string

	}

) => Promise<void>;

/** Remove navigation listeners and clear the current route */
export const destroy: () => void;

/** Prefix pathname with base url and add search params */
export const link: (

	/**
	 * Pathname
	 *
	 * Shouldn't include base url, should start with `/`, should be URL-encoded
	 */
	pathname: string,

	/** Options */
	options?: {

		/**
		 * Search params
		 *
		 * Shouldn't be URL-encoded
		 */
		searchParams?: { [ key: string ]: string }

	}

) => string;

/** Navigate programmatically */
export const navigate: (

	/**
	 * Pathname
	 *
	 * Shouldn't include base url, should start with `/`, should be URL-encoded
	 */
	pathname: string,

	/** Options */
	options?: {

		/**
		 * Search params
		 *
		 * Shouldn't be URL-encoded
		 */
		searchParams?: { [ key: string ]: string },

		/**
		 * Whether to replace the current history entry or add a new one
		 *
		 * Defaults to `false`
		 */
		replace?: boolean

	}

) => Promise<void>;

/** Reactive state of the current route */
export const route: {

	/** Component */
	readonly component: Component<any, {}> | null,

	/**
	 * Pathname
	 *
	 * Doesn't include base url, is URL-encoded
	 */
	readonly pathname: string,

	/**
	 * Params
	 *
	 * Is URL-decoded
	 */
	readonly params: { [ key: string ]: string | undefined },

	/**
	 * Search params
	 *
	 * Is URL-decoded
	 */
	readonly searchParams: { [ key: string ]: string | undefined }

};
