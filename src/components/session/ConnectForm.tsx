import { login } from "@inrupt/solid-client-authn-browser";
import { useState } from "react";

export const ConnectForm = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const podUrl = formData.get('podUrl') as string;

    if (podUrl) {
      setIsLoading(true);
      try {
        await login({
          oidcIssuer: podUrl,
          redirectUrl: window.location.href,
        });
      } catch (error) {
        setIsLoading(false);
        throw error;
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md"
    >
      <div className="mb-4">
        <label
          htmlFor="podUrl"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Connect your Pod at:
        </label>
        <input
          type="url"
          id="podUrl"
          name="podUrl"
          list="pod-providers"
          placeholder="https://solidcommunity.net"
          defaultValue="https://solidcommunity.net"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        />
        <datalist id="pod-providers">
          <option value="https://solidcommunity.net" />
          <option value="https://inrupt.net" />
          <option value="https://solidweb.org" />
          <option value="https://trinpod.us" />
          <option value="https://datapod.igrant.io" />
          <option value="https://pod.inrupt.com" />
        </datalist>
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Connecting...
          </>
        ) : (
          "Connect"
        )}
      </button>
    </form>
  );
};
