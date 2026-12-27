import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllCourseSlugs, getCourseDetailBySlug } from "@juneeth/core";
import { CourseDetailView } from "@/components/courses/CourseDetailView";

export function generateStaticParams() {
  return getAllCourseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseDetailBySlug(slug);
  if (!course) {
    return { title: "Course Not Found — Juneeth Consulting" };
  }
  return {
    title: `${course.title} — Juneeth Consulting`,
    description: course.summary,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseDetailBySlug(slug);
  if (!course) {
    notFound();
  }

  return <CourseDetailView course={course} />;
}
