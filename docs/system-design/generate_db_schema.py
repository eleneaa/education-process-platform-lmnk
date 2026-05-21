"""Generate database schema diagram from SQLAlchemy models."""
import json
from sqlalchemy import inspect, MetaData
from app.core.db import engine
from app import models  # noqa


def generate_mermaid_graph():
    """Generate Mermaid graph diagram from database."""
    metadata = MetaData()
    metadata.reflect(bind=engine)
    
    # Use graph format instead of ER for better compatibility
    mermaid = "graph TB\n"
    
    # Add nodes for each table
    for table_name in sorted(metadata.tables.keys()):
        if table_name == "alembic_version":
            continue
        table = metadata.tables[table_name]
        
        # Create a simple node for each table
        mermaid += f'    {table_name}["<b>{table_name.upper()}</b><br/>'
        
        # Add key columns
        for column in table.columns:
            if column.primary_key or column.foreign_keys:
                mermaid += f'{column.name} '
        
        mermaid += '"]\n'
    
    # Add relationships
    added_rels = set()
    for table_name in sorted(metadata.tables.keys()):
        if table_name == "alembic_version":
            continue
        table = metadata.tables[table_name]
        
        for fk in table.foreign_keys:
            ref_table = fk.column.table.name
            if ref_table == "alembic_version":
                continue
            
            rel_key = tuple(sorted([table_name, ref_table]))
            if rel_key not in added_rels:
                mermaid += f'    {ref_table} --> {table_name}\n'
                added_rels.add(rel_key)
    
    return mermaid


def generate_mermaid_er():
    """Generate ER diagram with proper syntax."""
    metadata = MetaData()
    metadata.reflect(bind=engine)
    
    mermaid = "erDiagram\n"
    
    for table_name in sorted(metadata.tables.keys()):
        if table_name == "alembic_version":
            continue
            
        table = metadata.tables[table_name]
        mermaid += f'    {table_name} {{\n'
        
        for column in table.columns:
            col_type = str(column.type).split('(')[0].upper()
            
            constraints = []
            if column.primary_key:
                constraints.append("PK")
            if not column.nullable and not column.primary_key:
                constraints.append("NOT NULL")
            
            constraint_str = f" {' '.join(constraints)}" if constraints else ""
            mermaid += f'        {col_type} {column.name}{constraint_str}\n'
        
        mermaid += '    }\n'
    
    # Add relationships
    for table_name in sorted(metadata.tables.keys()):
        if table_name == "alembic_version":
            continue
            
        table = metadata.tables[table_name]
        
        for fk in table.foreign_keys:
            ref_table = fk.column.table.name
            if ref_table == "alembic_version":
                continue
            mermaid += f'    {ref_table} ||--o{{ {table_name} : ""\n'
    
    return mermaid


def generate_json_schema():
    """Generate JSON schema from database."""
    metadata = MetaData()
    metadata.reflect(bind=engine)
    
    schema = {
        "tables": {},
        "relationships": []
    }
    
    for table_name in sorted(metadata.tables.keys()):
        table = metadata.tables[table_name]
        
        columns = {}
        for column in table.columns:
            columns[column.name] = {
                "type": str(column.type),
                "nullable": column.nullable,
                "primary_key": column.primary_key,
            }
        
        schema["tables"][table_name] = {
            "columns": columns
        }
    
    # Relationships
    for table_name in sorted(metadata.tables.keys()):
        table = metadata.tables[table_name]
        
        for fk in table.foreign_keys:
            schema["relationships"].append({
                "from": fk.column.table.name,
                "to": table_name,
                "column": str(fk.column),
                "foreign_key": fk.parent.name
            })
    
    return schema


if __name__ == "__main__":
    # Generate Mermaid diagram (graph version)
    mermaid_graph = generate_mermaid_graph()
    with open("schema_graph.mmd", "w") as f:
        f.write(mermaid_graph)
    print("✅ Mermaid graph saved to schema_graph.mmd")
    
    # Generate Mermaid ER diagram
    mermaid_er = generate_mermaid_er()
    with open("schema_er.mmd", "w") as f:
        f.write(mermaid_er)
    print("✅ Mermaid ER diagram saved to schema_er.mmd")
    
    # Generate JSON schema
    json_schema = generate_json_schema()
    with open("schema.json", "w") as f:
        json.dump(json_schema, f, indent=2)
    print("✅ JSON schema saved to schema.json")
    
    print("\n" + "="*60)
    print("Generated files:")
    print("="*60)
    print("  📊 schema_graph.mmd  (граф связей)")
    print("  📋 schema_er.mmd     (ER диаграмма)")
    print("  🔗 schema.json       (структурированные данные)")
    print("\nОткрой schema_graph.mmd в VS Code или GitHub для просмотра!")
