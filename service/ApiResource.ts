import axios, { AxiosError } from "axios";
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";

// import type { ApiError } from "../type/ApiError";

export class ApiResource {
  private axiosInstance: AxiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: process.env.EXPO_PUBLIC_API_URL,
      withCredentials: true,
      headers: {
        "Content-Type": "application/ld+json",
        Accept: "application/ld+json",
      },
      timeout: 10000,
    });

    this.setupInterceptors();
  }

  /**
   * Configuration des intercepteurs Axios
   */
  private setupInterceptors(): void {
    this.axiosInstance.interceptors.request.use(
      (config) => {
        if (process.env.DEV) {
          console.log(`[${config.method?.toUpperCase()}] ${config.url}`);
        }
        return config;
      },
      (error: AxiosError) => {
        console.error("Request Error:", error);
        return Promise.reject(error);
      },
    );

    this.axiosInstance.interceptors.response.use(
      (response: AxiosResponse) => {
        console.log(`[${response.status}] ${response.config.url}`);
        return response;
      },
      async (error: AxiosError) => {
        return Promise.reject(await this.handleError(error));
      },
    );
  }

  /**
   * Effectue une requête GET
   */
  public async get<T>(
    endpoint: string,
    options?: AxiosRequestConfig,
  ): Promise<T> {
    try {
      const response = await this.axiosInstance.get<T>(endpoint, options);
      return response.data;
    } catch (error) {
      console.error("GET Request Failed:");
      throw error;
    }
  }

  /**
   * Effectue une requête POST
   */
  public async post<T, D = unknown>(
    endpoint: string,
    data?: D,
    options?: AxiosRequestConfig,
  ): Promise<T> {
    try {
      const response = await this.axiosInstance.post<T>(
        endpoint,
        data,
        options,
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Effectue une requête PUT
   */
  public async put<T, D = unknown>(
    endpoint: string,
    data?: D,
    options?: AxiosRequestConfig,
  ): Promise<T> {
    try {
      const response = await this.axiosInstance.put<T>(endpoint, data, options);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Effectue une requête PATCH
   */
  public async patch<T, D = unknown>(
    endpoint: string,
    data?: D,
    options?: AxiosRequestConfig,
  ): Promise<T> {
    try {
      const response = await this.axiosInstance.patch<T>(
        endpoint,
        data,
        options,
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Effectue une requête DELETE
   */
  public async delete<T = void>(
    endpoint: string,
    options?: AxiosRequestConfig,
  ): Promise<T> {
    try {
      const response = await this.axiosInstance.delete<T>(endpoint, options);

      // Si c'est une réponse 204 No Content, retourner undefined
      if (response.status === 204) {
        return undefined as T;
      }

      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Gère les erreurs de manière centralisée et les transforme en ApiError
   */
  private async handleError(error: AxiosError): Promise<Error> {
    let errorMessage = "An unexpected error occurred";
    let errorDetails: any;

    if (error.response) {
      const status = error.response.status;
      const data = error.response.data as any;

      errorMessage = `HTTP Error ${status}`;
      errorDetails = {
        message: data?.message || data?.["hydra:description"] || errorMessage,
        status: status,
        errors: data?.errors || data?.violations,
      };

      console.error("API Error:", {
        status,
        message: errorDetails.message,
        errors: errorDetails.errors,
        url: error.config?.url,
      });

      if (status === 403) {
        errorDetails.message = "Vous n'avez pas les permissions nécessaires";
      } else if (status === 404) {
        errorDetails.message = "Ressource non trouvée";
      } else if (status === 422) {
        errorDetails.message = "Données de validation invalides";
      } else if (status >= 500) {
        errorDetails.message = "Erreur serveur, veuillez réessayer plus tard";
      }
    } else if (error.request) {
      errorDetails = {
        message:
          "Aucune réponse du serveur. Vérifiez votre connexion internet.",
        status: 0,
      };
      console.error("No Response:", error.request);
    } else {
      errorDetails = {
        message: error.message || errorMessage,
        status: 0,
      };
      console.error("Request Setup Error:", error.message);
    }

    const customError = new Error(errorDetails.message) as Error & {
      apiError: any;
    };
    customError.apiError = errorDetails;

    return customError;
  }

  /**
   * Change le Content-Type pour multipart/form-data (upload de fichiers)
   */
  public setMultipartHeaders(): void {
    this.axiosInstance.defaults.headers["Content-Type"] = "multipart/form-data";
  }

  /**
   * Réinitialise les headers par défaut
   */
  public resetHeaders(): void {
    this.axiosInstance.defaults.headers["Content-Type"] = "application/ld+json";
    this.axiosInstance.defaults.headers["Accept"] = "application/ld+json";
  }

  /**
   * Upload de fichier
   */
  public async uploadFile<T>(
    endpoint: string,
    file: File,
    fieldName: string = "file",
    additionalData?: Record<string, any>,
  ): Promise<T> {
    const formData = new FormData();
    formData.append(fieldName, file);

    if (additionalData) {
      Object.keys(additionalData).forEach((key) => {
        formData.append(key, additionalData[key]);
      });
    }

    try {
      const response = await this.axiosInstance.post<T>(endpoint, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Récupère l'instance Axios pour des besoins avancés
   */
  public getAxiosInstance(): AxiosInstance {
    return this.axiosInstance;
  }
}
