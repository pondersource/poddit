import { login } from "@inrupt/solid-client-authn-browser";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";

export type Props = {
  onUseOtherStorage: () => void;
};

export const ConnectForm = (props: Props) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const podUrl = formData.get("podUrl") as string;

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
    <div className="w-full min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-md mx-auto p-6 bg-white rounded-lg shadow-md"
      >
        <div className="mb-4 text-lg">
          <label
            htmlFor="podUrl"
            className="block font-medium text-gray-700 mb-2"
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
              <LoaderCircle className="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline" />
              Connecting...
            </>
          ) : (
            "Connect"
          )}
        </button>
        <button
          type="button"
          onClick={props.onUseOtherStorage}
          className="w-full mt-4 text-blue-600 hover:text-blue-800 font-medium hover:underline"
        >
          Use another storage
        </button>
      </form>
    </div>
  );
};
