import * as XLSX from "xlsx";

export class ExcelUtils {
  // Driver script to read and write test data from excel to test script

  public readExcel(
    filePath: string,
    sheetName: string,
  ): Record<string, unknown>[] {
    if (!filePath.trim()) {
      throw new Error("Excel file path must not be empty");
    }

    if (!sheetName.trim()) {
      throw new Error("Excel sheet name must not be empty");
    }

    const normalizedFilePath = filePath.trim();
    let workbook: XLSX.WorkBook;

    try {
      workbook = XLSX.readFile(normalizedFilePath);
    } catch (error) {
      const errorCode =
        typeof error === "object" && error !== null && "code" in error
          ? error.code
          : undefined;

      if (errorCode === "ENOENT") {
        throw new Error(`Excel file was not found: ${normalizedFilePath}`);
      }

      throw error;
    }

    if (!workbook.SheetNames.length)
      throw new Error(`No worksheets were found in ${normalizedFilePath}`);

    const normalizeSheetName = (name: string): string =>
      name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

    const normalizedSheetName = normalizeSheetName(sheetName);
    const resolvedSheetName = workbook.SheetNames.find(
      (name) => normalizeSheetName(name) === normalizedSheetName,
    );

    if (!resolvedSheetName) {
      throw new Error(
        `Sheet "${sheetName}" was not found in ${normalizedFilePath}. Available sheets: ${workbook.SheetNames.join(", ")}`,
      );
    }

    const worksheet = workbook.Sheets[resolvedSheetName];

    if (!worksheet) {
      throw new Error(
        `No data was found in sheet "${resolvedSheetName}" in ${normalizedFilePath}`,
      );
    }

    return XLSX.utils.sheet_to_json<Record<string, unknown>>(worksheet, {
      defval: "",
    });
  }
}
