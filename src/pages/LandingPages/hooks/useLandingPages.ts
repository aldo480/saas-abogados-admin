import { useState } from "react";
import { api } from "../../../services/api";
import type {
  LandingPage,
  LandingPageTemplate,
  CreateLandingPageDTO,
  UpdateLandingPageDTO,
} from "../../../types/LandingPage/LandingPage.model";

export function useLandingPages() {
  const [templates, setTemplates] = useState<LandingPageTemplate[]>([]);
  const [myLandingPages, setMyLandingPages] = useState<LandingPage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Cargar templates disponibles
   */
  const fetchTemplates = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.landingPages.getTemplates();
      setTemplates(data);
    } catch (err) {
      setError("Error al cargar los templates");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Cargar MIS landing pages
   */
  const fetchMyLandingPages = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.landingPages.getMyLandingPages();
      setMyLandingPages(data);
    } catch (err) {
      setError("Error al cargar tus landing pages");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Crear una nueva landing page
   */
  const createLandingPage = async (data: CreateLandingPageDTO) => {
    try {
      setLoading(true);
      setError(null);
      const newLandingPage = await api.landingPages.create(data);
      setMyLandingPages((prev) => [...prev, newLandingPage]);
      return newLandingPage;
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || "Error al crear la landing page";
      setError(errorMessage);
      console.error(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Actualizar una landing page existente
   */
  const updateLandingPage = async (
    id: string,
    data: UpdateLandingPageDTO
  ) => {
    try {
      setLoading(true);
      setError(null);
      const updated = await api.landingPages.update(id, data);
      setMyLandingPages((prev) =>
        prev.map((lp) => (lp.id === id ? updated : lp))
      );
      return updated;
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || "Error al actualizar la landing page";
      setError(errorMessage);
      console.error(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Eliminar una landing page
   */
  const deleteLandingPage = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await api.landingPages.delete(id);
      setMyLandingPages((prev) => prev.filter((lp) => lp.id !== id));
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || "Error al eliminar la landing page";
      setError(errorMessage);
      console.error(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Obtener una landing page por ID
   */
  const getLandingPageById = async (id: string): Promise<LandingPage> => {
    try {
      setLoading(true);
      setError(null);
      return await api.landingPages.getById(id);
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || "Error al cargar la landing page";
      setError(errorMessage);
      console.error(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Obtener un template por slug
   */
  const getTemplateBySlug = async (
    slug: string
  ): Promise<LandingPageTemplate> => {
    try {
      setLoading(true);
      setError(null);
      return await api.landingPages.getTemplateBySlug(slug);
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || "Error al cargar el template";
      setError(errorMessage);
      console.error(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Obtener un template por ID
   * Como el backend no tiene endpoint getTemplateById, cargamos todos y filtramos
   */
  const getTemplateById = async (
    id: string
  ): Promise<LandingPageTemplate> => {
    try {
      setLoading(true);
      setError(null);
      const allTemplates = await api.landingPages.getTemplates();
      const template = allTemplates.find((t) => t.id === id);

      if (!template) {
        throw new Error("Template no encontrado");
      }

      return template;
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || "Error al cargar el template";
      setError(errorMessage);
      console.error(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    // State
    templates,
    myLandingPages,
    loading,
    error,

    // Actions
    fetchTemplates,
    fetchMyLandingPages,
    createLandingPage,
    updateLandingPage,
    deleteLandingPage,
    getLandingPageById,
    getTemplateBySlug,
    getTemplateById,
  };
}
