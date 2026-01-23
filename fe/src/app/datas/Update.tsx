"use client";

import { BaseLayout } from "@/components/layouts/base-layout";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { getAllGenres, getMovieById, updateMovie } from "@/service/data-table";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";

const movieFormSchema = z.object({
  imdbId: z.string().min(1),
  title: z.string().min(1),
  originalTitle: z.string().optional(),
  description: z.string().optional(),
  releaseDate: z.string(),

  startYear: z.coerce.number(),
  runtimeMinutes: z.coerce.number(),
  averageRating: z.coerce.number(),
  numVotes: z.coerce.number(),
  metascore: z.coerce.number(),

  contentRating: z.string(),
  isAdult: z.boolean(),
  posterUrl: z.string().url(),
  trailerUrl: z.string().url(),

  genreIds: z.array(z.string()).min(1, "Select at least one genre"),
});

type MovieFormValues = z.infer<typeof movieFormSchema>;

export default function Update() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [genres, setGenres] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<MovieFormValues>({
    resolver: zodResolver(movieFormSchema),
    defaultValues: {
      imdbId: "",
      title: "",
      originalTitle: "",
      description: "",
      releaseDate: "",

      startYear: 2024,
      runtimeMinutes: 120,
      averageRating: 0,
      numVotes: 0,
      metascore: 0,

      contentRating: "PG-13",
      isAdult: false,
      posterUrl: "",
      trailerUrl: "",
      genreIds: [],
    },
  });

  useEffect(() => {
    getAllGenres()
      .then(setGenres)
      .catch((error) => console.error("Failed to load genres:", error));
    if (id) {
      getMovieById(id)
        .then((movie) => {
          form.reset({
            imdbId: movie.imdbId || "",
            title: movie.title || "",
            originalTitle: movie.originalTitle || "",
            description: movie.description || "",
            releaseDate: movie.releaseDate || "",
            startYear: movie.startYear || 2024,
            runtimeMinutes: movie.runtimeMinutes || 120,
            averageRating: movie.averageRating || 0,
            numVotes: movie.numVotes || 0,
            metascore: movie.metascore || 0,
            contentRating: movie.contentRating || "PG-13",
            isAdult: movie.isAdult || false,
            posterUrl: movie.posterUrl || "",
            trailerUrl: movie.trailerUrl || "",
            genreIds: movie.genres?.map((g: any) => g.id) || [],
          });
        })
        .catch((error) => {
          console.error("Failed to load movie:", error);
          toast({
            title: "Error",
            description: "Failed to load movie data.",
            variant: "destructive",
          });
        })
        .finally(() => setLoading(false));
    }
  }, [id, form, toast]);

  const onSubmit = async (values: MovieFormValues) => {
    if (!id) return;

    setSubmitting(true);
    try {
      console.log("UPDATE DATA 👉", values);

      const result = await updateMovie(id, values);
      console.log("UPDATED 👉", result);

      toast({
        title: "Success!",
        description: "Movie has been updated successfully.",
      });

      setTimeout(() => {
        navigate("/data");
      }, 1000);
    } catch (error) {
      console.error("Failed to update movie:", error);
      toast({
        title: "Error",
        description: "Failed to update movie. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleBack = () => {
    navigate("/data");
  };

  if (loading) {
    return (
      <BaseLayout>
        <div className="flex-1 space-y-6 px-6 pt-0">
          <div className="flex items-center justify-center h-96">
            <div className="text-muted-foreground">Loading movie data...</div>
          </div>
        </div>
      </BaseLayout>
    );
  }

  return (
    <BaseLayout>
      <div className="flex-1 space-y-6 px-6 pt-0">
        <Button variant="ghost" onClick={handleBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Movies
        </Button>
        <Card>
          <CardHeader>
            <CardTitle>Update Movie</CardTitle>
            <CardDescription>Edit movie information</CardDescription>
          </CardHeader>

          <CardContent>
            <Form {...form}>
              <form
                className="space-y-6"
                onSubmit={form.handleSubmit(onSubmit)}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* IMDB ID */}
                  <FormField
                    control={form.control}
                    name="imdbId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>IMDB ID</FormLabel>
                        <FormControl>
                          <Input placeholder="tt1234567" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Title */}
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl>
                          <Input placeholder="Movie title" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Original Title */}
                  <FormField
                    control={form.control}
                    name="originalTitle"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Original Title</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Original movie title"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Release Date */}
                  <FormField
                    control={form.control}
                    name="releaseDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Release Date</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Start Year */}
                  <FormField
                    control={form.control}
                    name="startYear"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Start Year</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Runtime */}
                  <FormField
                    control={form.control}
                    name="runtimeMinutes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Runtime (minutes)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Content Rating */}
                  <FormField
                    control={form.control}
                    name="contentRating"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Content Rating</FormLabel>
                        <FormControl>
                          <Input placeholder="PG-13" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Average Rating */}
                  <FormField
                    control={form.control}
                    name="averageRating"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Average Rating</FormLabel>
                        <FormControl>
                          <Input type="number" step="0.1" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Votes */}
                  <FormField
                    control={form.control}
                    name="numVotes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Number of Votes</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Metascore */}
                  <FormField
                    control={form.control}
                    name="metascore"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Metascore</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Poster */}
                  <FormField
                    control={form.control}
                    name="posterUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Poster URL</FormLabel>
                        <FormControl>
                          <Input type="url" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Trailer */}
                  <FormField
                    control={form.control}
                    name="trailerUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Trailer URL</FormLabel>
                        <FormControl>
                          <Input type="url" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Description */}
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea rows={4} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Adult */}
                <FormField
                  control={form.control}
                  name="isAdult"
                  render={({ field }) => (
                    <FormItem className="flex items-center gap-4">
                      <FormLabel>Adult Content</FormLabel>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                {/* Genres */}
                <FormField
                  control={form.control}
                  name="genreIds"
                  render={() => (
                    <FormItem>
                      <div className="mb-4">
                        <FormLabel>Genres</FormLabel>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {genres.map((genre) => (
                          <FormField
                            key={genre.id}
                            control={form.control}
                            name="genreIds"
                            render={({ field }) => {
                              return (
                                <FormItem
                                  key={genre.id}
                                  className="flex flex-row items-start space-x-3 space-y-0"
                                >
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value?.includes(genre.id)}
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? field.onChange([
                                              ...field.value,
                                              genre.id,
                                            ])
                                          : field.onChange(
                                              field.value?.filter(
                                                (value) => value !== genre.id
                                              )
                                            );
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="font-normal cursor-pointer">
                                    {genre.name}
                                  </FormLabel>
                                </FormItem>
                              );
                            }}
                          />
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Actions */}
                <div className="flex gap-3">
                  <Button type="submit" disabled={submitting}>
                    {submitting ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-2 h-4 w-4"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Updating...
                      </>
                    ) : (
                      "Update Movie"
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    disabled={submitting}
                    onClick={handleBack}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </BaseLayout>
  );
}
