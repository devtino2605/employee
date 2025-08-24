package com.employee.dto.response;

import java.util.List;

public class PaginatedResponse<T> {
    private MetaDTO meta;
    private List<T> content;

    public PaginatedResponse(MetaDTO meta, List<T> content) {
        this.meta = meta;
        this.content = content;
    }

    public MetaDTO getMeta() { return meta; }
    public void setMeta(MetaDTO meta) { this.meta = meta; }
    public List<T> getContent() { return content; }
    public void setContent(List<T> content) { this.content = content; }
}
