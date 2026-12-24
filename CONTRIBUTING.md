# Contributing / 参与维护

- Base focused changes on `develop/calculator`. Include the revision, synthetic inputs, expected and actual results, and checks run. For user-visible changes, update both language guides where affected.
- Rebuild with Node.js 26.12.1 and use the [verification checklist](tests/README.md). Do not commit generated `dist/`, credentials, customer data, or private evidence.
- Review share-link and embed compatibility before changing a format or output path. Preserve the provider URL, model, units and verification date when updating API rate snapshots; do not use an unverified rate or imply live pricing.
- See [maintenance](docs/maintenance.md) for the build boundary and [security](SECURITY.md) for sensitive reports. Do not add or change licensing terms without explicit maintainer authorization.

请基于 `develop/calculator` 提交小范围变更，注明提交号、虚构输入、预期与实测结果，并按[验证清单](tests/README.md)检查。涉及界面或使用方式时同步双语文档；涉及分享格式、嵌入路径和费率时，先核对兼容性与出处。不要提交生成目录或私密材料，也不要自行添加或变更许可证。
