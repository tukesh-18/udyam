/*
  Warnings:

  - You are about to drop the `UdyamRegistration` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "public"."UdyamRegistration";

-- CreateTable
CREATE TABLE "public"."Step1Submission" (
    "id" SERIAL NOT NULL,
    "aadhaar_number" VARCHAR(12),
    "entrepreneur_name" VARCHAR(100),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Step1Submission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Step2Submission" (
    "id" SERIAL NOT NULL,
    "step1Id" INTEGER NOT NULL,
    "type_of_organisation" TEXT NOT NULL,
    "pan_number" VARCHAR(10) NOT NULL,
    "pan_holder_name" TEXT NOT NULL,
    "dob_or_doi_as_per_pan" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Step2Submission_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Step2Submission_step1Id_key" ON "public"."Step2Submission"("step1Id");

-- AddForeignKey
ALTER TABLE "public"."Step2Submission" ADD CONSTRAINT "Step2Submission_step1Id_fkey" FOREIGN KEY ("step1Id") REFERENCES "public"."Step1Submission"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
