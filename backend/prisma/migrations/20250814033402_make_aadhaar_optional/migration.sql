/*
  Warnings:

  - You are about to drop the `UdyamSubmission` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "public"."UdyamSubmission";

-- CreateTable
CREATE TABLE "public"."UdyamRegistration" (
    "id" SERIAL NOT NULL,
    "type_of_organisation" TEXT NOT NULL,
    "pan_number" VARCHAR(10) NOT NULL,
    "pan_holder_name" TEXT NOT NULL,
    "dob_or_doi_as_per_pan" TIMESTAMP(3) NOT NULL,
    "aadhaar_number" VARCHAR(12),
    "entrepreneur_name" VARCHAR(100),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UdyamRegistration_pkey" PRIMARY KEY ("id")
);
